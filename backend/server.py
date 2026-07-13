from fastapi import FastAPI, APIRouter, HTTPException, BackgroundTasks, Depends, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import ssl
import smtplib
import logging
import bcrypt
import jwt
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.utils import formatdate
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="AM Group of Education API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ---------- Auth constants ----------
JWT_ALGORITHM = "HS256"
JWT_TTL_HOURS = 8


def _jwt_secret() -> str:
    return os.environ["JWT_SECRET"]


def _hash_password(pw: str) -> str:
    return bcrypt.hashpw(pw.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def _verify_password(pw: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(pw.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


# Hash admin password once at boot from env; we don't persist it in Mongo.
_ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "").strip().lower()
_ADMIN_HASH = _hash_password(os.environ.get("ADMIN_PASSWORD", "")) if os.environ.get("ADMIN_PASSWORD") else ""


def _create_access_token(email: str) -> str:
    payload = {
        "sub": email,
        "role": "admin",
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_TTL_HOURS),
        "iat": datetime.now(timezone.utc),
        "type": "access",
    }
    return jwt.encode(payload, _jwt_secret(), algorithm=JWT_ALGORITHM)


def require_admin(authorization: Optional[str] = Header(default=None)) -> dict:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.split(" ", 1)[1].strip()
    try:
        payload = jwt.decode(token, _jwt_secret(), algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    if payload.get("role") != "admin" or payload.get("type") != "access":
        raise HTTPException(status_code=403, detail="Forbidden")
    return payload


# ---------- Models ----------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ContactCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    phone: str = Field(..., min_length=4, max_length=30)
    email: EmailStr
    subject: Optional[str] = Field(default="", max_length=200)
    course: Optional[str] = Field(default="", max_length=120)
    message: str = Field(..., min_length=1, max_length=2000)


class Contact(ContactCreate):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    email_sent: bool = False


class EnrollmentCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    phone: str = Field(..., min_length=4, max_length=30)
    email: EmailStr
    course: str = Field(..., min_length=1, max_length=200)
    standard: Optional[str] = Field(default="", max_length=60)
    board: Optional[str] = Field(default="", max_length=60)


class Enrollment(EnrollmentCreate):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1, max_length=200)


class LoginResponse(BaseModel):
    token: str
    email: EmailStr
    role: str = "admin"
    expires_in: int = JWT_TTL_HOURS * 3600


# ---------- Email helper (SMTP) ----------
def _smtp_configured() -> bool:
    return bool(os.environ.get("SMTP_HOST") and os.environ.get("SMTP_USER") and os.environ.get("SMTP_PASSWORD"))


def send_contact_email(contact: Contact) -> bool:
    if not _smtp_configured():
        logger.info("SMTP not configured — skipping email dispatch.")
        return False

    host = os.environ["SMTP_HOST"]
    port = int(os.environ.get("SMTP_PORT", "587"))
    user = os.environ["SMTP_USER"]
    password = os.environ["SMTP_PASSWORD"]
    to_addr = os.environ.get("SMTP_TO", "arifmulani5518@gmail.com")
    from_addr = os.environ.get("SMTP_FROM", user)

    ts_local = contact.created_at.astimezone().strftime("%A, %d %B %Y — %I:%M %p (%Z)")
    subject_line = f"[AM Group Enquiry] {contact.subject or contact.course or 'New Enquiry'} — {contact.name}"

    text_body = (
        f"New enquiry received via amgroupofeducation website\n"
        f"---------------------------------------------------\n"
        f"Name:      {contact.name}\n"
        f"Email:     {contact.email}\n"
        f"Phone:     {contact.phone}\n"
        f"Subject:   {contact.subject or '(not provided)'}\n"
        f"Course:    {contact.course or '(not provided)'}\n"
        f"Date/Time: {ts_local}\n\n"
        f"Message:\n{contact.message}\n"
    )

    html_body = f"""
    <div style="font-family:Poppins,Arial,sans-serif;max-width:640px;margin:auto;border:1px solid #E5D9CE;border-radius:16px;overflow:hidden">
      <div style="background:#4E342E;color:#fff;padding:18px 24px">
        <div style="font-size:12px;letter-spacing:.2em;color:#D4AF37;text-transform:uppercase">AM Group of Education</div>
        <div style="font-size:20px;font-weight:700;margin-top:4px">New Enquiry from Website</div>
      </div>
      <div style="padding:24px;background:#F8F5F2;color:#2A1E18">
        <table style="width:100%;font-size:14px;border-collapse:collapse">
          <tr><td style="padding:6px 0;color:#6F4E37;font-weight:600;width:120px">Name</td><td>{contact.name}</td></tr>
          <tr><td style="padding:6px 0;color:#6F4E37;font-weight:600">Email</td><td>{contact.email}</td></tr>
          <tr><td style="padding:6px 0;color:#6F4E37;font-weight:600">Phone</td><td>{contact.phone}</td></tr>
          <tr><td style="padding:6px 0;color:#6F4E37;font-weight:600">Subject</td><td>{contact.subject or '—'}</td></tr>
          <tr><td style="padding:6px 0;color:#6F4E37;font-weight:600">Course</td><td>{contact.course or '—'}</td></tr>
          <tr><td style="padding:6px 0;color:#6F4E37;font-weight:600">Date &amp; Time</td><td>{ts_local}</td></tr>
        </table>
        <div style="margin-top:18px;padding:16px;background:#fff;border:1px solid #E5D9CE;border-radius:12px">
          <div style="font-size:12px;color:#6F4E37;font-weight:600;letter-spacing:.15em;text-transform:uppercase">Message</div>
          <div style="margin-top:6px;white-space:pre-wrap">{contact.message}</div>
        </div>
      </div>
      <div style="padding:12px 24px;font-size:12px;color:#5C4A3D;background:#fff">This email was sent automatically from amgroupofeducation.in</div>
    </div>
    """

    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject_line
    msg["From"] = from_addr
    msg["To"] = to_addr
    msg["Reply-To"] = contact.email
    msg["Date"] = formatdate(localtime=True)
    msg.attach(MIMEText(text_body, "plain"))
    msg.attach(MIMEText(html_body, "html"))

    try:
        if port == 465:
            with smtplib.SMTP_SSL(host, port, context=ssl.create_default_context(), timeout=15) as s:
                s.login(user, password)
                s.sendmail(from_addr, [to_addr], msg.as_string())
        else:
            with smtplib.SMTP(host, port, timeout=15) as s:
                s.ehlo()
                s.starttls(context=ssl.create_default_context())
                s.ehlo()
                s.login(user, password)
                s.sendmail(from_addr, [to_addr], msg.as_string())
        logger.info("Contact email sent to %s", to_addr)
        return True
    except Exception as e:
        logger.exception("Failed to send contact email: %s", e)
        return False


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "AM Group of Education API is running", "smtp_configured": _smtp_configured()}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    rows = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for r in rows:
        if isinstance(r.get('timestamp'), str):
            r['timestamp'] = datetime.fromisoformat(r['timestamp'])
    return rows


@api_router.post("/contact", response_model=Contact)
async def create_contact(payload: ContactCreate, background_tasks: BackgroundTasks):
    obj = Contact(**payload.model_dump())
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contacts.insert_one(doc)
    if _smtp_configured():
        background_tasks.add_task(send_contact_email, obj)
    return obj


@api_router.get("/contact", response_model=List[Contact])
async def list_contacts():
    rows = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


@api_router.post("/enroll", response_model=Enrollment)
async def create_enrollment(payload: EnrollmentCreate):
    obj = Enrollment(**payload.model_dump())
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.enrollments.insert_one(doc)
    return obj


@api_router.get("/enroll", response_model=List[Enrollment])
async def list_enrollments():
    rows = await db.enrollments.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


# ---------- Auth / Admin ----------
@api_router.post("/auth/login", response_model=LoginResponse)
async def admin_login(payload: LoginRequest):
    email = payload.email.strip().lower()
    if not _ADMIN_EMAIL or not _ADMIN_HASH:
        raise HTTPException(status_code=500, detail="Admin credentials are not configured on the server.")
    if email != _ADMIN_EMAIL or not _verify_password(payload.password, _ADMIN_HASH):
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    token = _create_access_token(email)
    return LoginResponse(token=token, email=email)


@api_router.get("/auth/me")
async def auth_me(user=Depends(require_admin)):
    return {"email": user.get("sub"), "role": user.get("role", "admin")}


@api_router.get("/admin/contacts", response_model=List[Contact])
async def admin_list_contacts(_user=Depends(require_admin)):
    rows = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


@api_router.get("/admin/enrollments", response_model=List[Enrollment])
async def admin_list_enrollments(_user=Depends(require_admin)):
    rows = await db.enrollments.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


@api_router.delete("/admin/contacts/{contact_id}")
async def admin_delete_contact(contact_id: str, _user=Depends(require_admin)):
    res = await db.contacts.delete_one({"id": contact_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"deleted": True, "id": contact_id}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
