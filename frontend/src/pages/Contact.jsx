import { useState } from "react";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import { CONTACT } from "@/constants/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", course: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    const dateTime = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    const whatsappText =
      `*New Enquiry - AM Group of Education*\n\n` +
      `*Name:* ${form.name}\n` +
      `*Phone:* ${form.phone}\n` +
      `*Email:* ${form.email}\n` +
      `*Subject:* ${form.subject || "N/A"}\n` +
      `*Course:* ${form.course || "Not Selected"}\n` +
      `*Message:* ${form.message}\n` +
      `*Date & Time:* ${dateTime}`;

    const whatsappUrl = `https://wa.me/918390860276?text=${encodeURIComponent(whatsappText)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your enquiry details!");
    setForm({ name: "", phone: "", email: "", subject: "", course: "", message: "" });
    setLoading(false);
  };

  return (
    <div>
      <PageHeader title="Contact Us" subtitle="Talk to a counsellor today. We respond within 24 hours." crumb="Contact" />

      <section className="py-16 bg-white overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2" data-aos="fade-right">
            <span className="kicker">Get in touch</span>
            <h2 className="display-serif mt-3 text-3xl sm:text-4xl font-bold text-brand-dark">We&apos;d love to hear from you</h2>
            <p className="mt-3 text-brand-mute">Reach out directly — our team responds within a business day.</p>

            <ul className="mt-8 space-y-4">
              <li className="group flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-cream p-5 lift" data-testid="contact-info-phone">
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-dark text-brand-gold grid place-items-center shadow-md">
                  <i className="fa-solid fa-phone text-lg" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-brand-primary font-semibold">Phone</div>
                  <a href={`tel:${CONTACT.phone}`} className="text-brand-dark font-semibold text-lg hover:text-brand-gold transition-colors">{CONTACT.phone}</a>
                  <div className="text-xs text-brand-mute mt-1">Mon – Sat · 9:00 AM – 8:00 PM</div>
                </div>
              </li>
              <li className="group flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-cream p-5 lift" data-testid="contact-info-email">
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-dark text-brand-gold grid place-items-center shadow-md">
                  <i className="fa-solid fa-envelope text-lg" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-brand-primary font-semibold">Email</div>
                  <a href={`mailto:${CONTACT.email}`} className="text-brand-dark font-semibold text-lg hover:text-brand-gold transition-colors break-all">{CONTACT.email}</a>
                  <div className="text-xs text-brand-mute mt-1">We reply within 24 hours</div>
                </div>
              </li>
            </ul>

            <div className="mt-8 rounded-2xl border border-brand-line bg-brand-dark text-white p-6">
              <div className="text-xs uppercase tracking-widest text-brand-gold font-semibold">Prefer WhatsApp?</div>
              <p className="text-sm text-white/85 mt-2">Message us on <a href="https://wa.me/918390860276" target="_blank" rel="noreferrer" className="underline text-brand-gold">{CONTACT.phone}</a> and a counsellor will get back to you.</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="lg:col-span-3 rounded-2xl bg-brand-cream border border-brand-line p-6 sm:p-8" data-aos="fade-left" data-testid="contact-form">
            <h3 className="display-serif text-2xl font-bold text-brand-dark">Send a message</h3>
            <p className="text-sm text-brand-mute mt-1">Fill the form and our counsellor will reach out.</p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-widest text-brand-primary font-semibold">Name *</label>
                <input value={form.name} onChange={update("name")} required data-testid="contact-name" className="mt-1 w-full rounded-lg border border-brand-line bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="Your full name" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-brand-primary font-semibold">Phone *</label>
                <input value={form.phone} onChange={update("phone")} required data-testid="contact-phone" className="mt-1 w-full rounded-lg border border-brand-line bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="+91…" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-widest text-brand-primary font-semibold">Email *</label>
                <input type="email" value={form.email} onChange={update("email")} required data-testid="contact-email" className="mt-1 w-full rounded-lg border border-brand-line bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="you@example.com" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-widest text-brand-primary font-semibold">Subject</label>
                <input value={form.subject} onChange={update("subject")} data-testid="contact-subject" className="mt-1 w-full rounded-lg border border-brand-line bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="e.g. Enquiry about NEET Foundation" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-widest text-brand-primary font-semibold">Course Interested In</label>
                <select value={form.course} onChange={update("course")} data-testid="contact-course" className="mt-1 w-full rounded-lg border border-brand-line bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold">
                  <option value="">Select a course (optional)</option>
                  <option>Spoken English</option>
                  <option>School (1st - 10th)</option>
                  <option>11th / 12th Science</option>
                  <option>NEET / JEE</option>
                  <option>UPSC / MPSC</option>
                  <option>Government Exams</option>
                  <option>Foreign Languages</option>
                  <option>IT / Programming</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-widest text-brand-primary font-semibold">Message *</label>
                <textarea value={form.message} onChange={update("message")} required data-testid="contact-message" rows="4" className="mt-1 w-full rounded-lg border border-brand-line bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold" placeholder="How can we help you?" />
              </div>
            </div>

            <button type="submit" disabled={loading} data-testid="contact-submit-btn" className="btn-primary mt-6 w-full justify-center">
              {loading ? <><i className="fa-solid fa-spinner fa-spin" /> Sending…</> : <>Send Message <i className="fa-solid fa-paper-plane" /></>}
            </button>
            <p className="mt-3 text-xs text-brand-mute text-center">Your enquiry (with name, email, phone, subject, message and date &amp; time) is delivered directly to our team.</p>
          </form>
        </div>
      </section>
    </div>
  );
}
