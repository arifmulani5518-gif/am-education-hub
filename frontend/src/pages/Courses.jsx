import { useState } from "react";
import { Link } from "react-router-dom";
import { SCHOOL_CLASSES, BOARDS, SUBJECTS, HIGHER_SEC, COMPETITIVE, UPSC, MPSC, GOVT_EXAMS } from "@/constants/site";
import PageHeader from "@/components/PageHeader";

function StandardCard({ name, idx }) {
  const [board, setBoard] = useState("");
  const [subject, setSubject] = useState("");
  return (
    <div className="lift rounded-2xl border border-brand-line bg-white p-5" data-aos="fade-up" data-aos-delay={idx*40} data-testid={`standard-card-${idx}`}>
      <div className="flex items-center justify-between">
        <span className="text-brand-gold font-bold text-lg display-serif">{String(idx+1).padStart(2,"0")}</span>
        <i className="fa-solid fa-book-open text-brand-primary" />
      </div>
      <h3 className="mt-3 font-semibold text-brand-dark">{name}</h3>

      <label className="block text-[10px] uppercase tracking-widest text-brand-mute mt-4 mb-1">Board</label>
      <select
        value={board}
        onChange={(e)=>setBoard(e.target.value)}
        data-testid={`standard-board-select-${idx}`}
        className="w-full rounded-lg border border-brand-line bg-brand-cream px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
      >
        <option value="">Select board…</option>
        {BOARDS.map(b => <option key={b} value={b}>{b}</option>)}
      </select>

      <label className="block text-[10px] uppercase tracking-widest text-brand-mute mt-3 mb-1">Subject</label>
      <select
        value={subject}
        onChange={(e)=>setSubject(e.target.value)}
        data-testid={`standard-subject-select-${idx}`}
        className="w-full rounded-lg border border-brand-line bg-brand-cream px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
      >
        <option value="">Select subject…</option>
        {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
      </select>

      <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-gold transition-colors" data-testid={`standard-enroll-${idx}`}>
        Enroll <i className="fa-solid fa-arrow-right text-xs" />
      </Link>
    </div>
  );
}

export default function Courses() {
  return (
    <div>
      <PageHeader title="Courses" subtitle="Comprehensive programs from 1st Standard to Higher Secondary and beyond — with dedicated coaching for competitive exams." crumb="Courses" />

      {/* Classes 1-10 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="kicker">School Education</span>
          <h2 className="display-serif mt-3 text-3xl sm:text-4xl font-bold text-brand-dark">Classes 1 – 10</h2>
          <p className="text-brand-mute mt-2 max-w-2xl">Choose your board (SSC / CBSE / ICSE) and a core subject — English, Mathematics or Science.</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {BOARDS.map((b) => (
              <span key={b} className="text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full bg-brand-gold/15 text-brand-primary border border-brand-gold/40">
                <i className="fa-solid fa-award mr-2" /> {b}
              </span>
            ))}
            {SUBJECTS.map((s) => (
              <span key={s} className="text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full bg-brand-cream text-brand-dark border border-brand-line">
                <i className="fa-solid fa-book-open mr-2 text-brand-gold" /> {s}
              </span>
            ))}
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SCHOOL_CLASSES.map((s, i) => <StandardCard key={s} name={s} idx={i} />)}
          </div>
        </div>
      </section>

      {/* Classes 11-12 — separate */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="kicker">Higher Secondary</span>
          <h2 className="display-serif mt-3 text-3xl sm:text-4xl font-bold text-brand-dark">Classes 11 &amp; 12</h2>
          <p className="text-brand-mute mt-2 max-w-2xl">Board-aligned coaching with integrated entrance-exam preparation for NEET, JEE and universities.</p>
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {HIGHER_SEC.map((c, i) => (
              <div key={c.title} className="lift rounded-2xl border border-brand-line bg-white p-8" data-aos="fade-up" data-aos-delay={i*80} data-testid={`hs-card-${i}`}>
                <div className="flex items-center gap-4">
                  <span className="w-14 h-14 rounded-2xl bg-brand-dark text-brand-gold grid place-items-center text-2xl"><i className={`fa-solid fa-${c.icon}`} /></span>
                  <h3 className="display-serif text-2xl font-bold text-brand-dark">{c.title}</h3>
                </div>
                <p className="mt-4 text-brand-mute leading-relaxed">{c.desc}</p>
                <Link to="/contact" className="btn-primary mt-6 !px-6 !py-2.5 text-xs">Enroll <i className="fa-solid fa-arrow-right" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Exams */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="kicker">Competitive Exams</span>
          <h2 className="display-serif mt-3 text-3xl sm:text-4xl font-bold text-brand-dark">NEET, JEE &amp; Foundation</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPETITIVE.map((c, i) => (
              <div key={c.title} className="lift relative rounded-2xl border border-brand-line bg-brand-cream p-6" data-aos="fade-up" data-aos-delay={i*60} data-testid={`competitive-card-${i}`}>
                <span className="w-12 h-12 rounded-xl bg-brand-primary text-brand-gold grid place-items-center"><i className={`fa-solid fa-${c.icon}`} /></span>
                <h3 className="mt-4 font-semibold text-brand-dark text-lg">{c.title}</h3>
                <p className="mt-2 text-sm text-brand-mute leading-relaxed">{c.desc}</p>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-gold">Enroll <i className="fa-solid fa-arrow-right text-xs" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UPSC / MPSC */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-brand-line bg-white p-8" data-aos="fade-right">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-xl bg-brand-dark text-brand-gold grid place-items-center"><i className="fa-solid fa-landmark" /></span>
              <h3 className="display-serif text-2xl font-bold text-brand-dark">UPSC Courses</h3>
            </div>
            <p className="mt-2 text-sm text-brand-mute">Strategic prep with mentors who&apos;ve appeared for the UPSC interview.</p>
            <ul className="mt-4 space-y-2">
              {UPSC.map(u => (
                <li key={u} className="flex items-center justify-between bg-brand-cream border border-brand-line rounded-xl px-4 py-3">
                  <span className="font-medium text-brand-dark">{u}</span>
                  <Link to="/contact" className="text-sm text-brand-primary hover:text-brand-gold font-semibold">Enroll <i className="fa-solid fa-arrow-right text-xs" /></Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-brand-line bg-white p-8" data-aos="fade-left">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-xl bg-brand-dark text-brand-gold grid place-items-center"><i className="fa-solid fa-scale-balanced" /></span>
              <h3 className="display-serif text-2xl font-bold text-brand-dark">MPSC Courses</h3>
            </div>
            <p className="mt-2 text-sm text-brand-mute">Maharashtra Public Service Commission — every cadre, every paper.</p>
            <ul className="mt-4 space-y-2">
              {MPSC.map(u => (
                <li key={u} className="flex items-center justify-between bg-brand-cream border border-brand-line rounded-xl px-4 py-3">
                  <span className="font-medium text-brand-dark">{u}</span>
                  <Link to="/contact" className="text-sm text-brand-primary hover:text-brand-gold font-semibold">Enroll <i className="fa-solid fa-arrow-right text-xs" /></Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Govt Exams */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="kicker">Government Exam Preparation</span>
          <h2 className="display-serif mt-3 text-3xl sm:text-4xl font-bold text-brand-dark">Every Govt. Exam, One Roof</h2>
          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {GOVT_EXAMS.map((g, i) => (
              <div key={g.title} className="lift rounded-2xl border border-brand-line bg-brand-cream p-5 flex items-center gap-4" data-aos="fade-up" data-aos-delay={i*40} data-testid={`govt-card-${i}`}>
                <span className="w-12 h-12 rounded-xl bg-brand-primary text-brand-gold grid place-items-center"><i className={`fa-solid fa-${g.icon}`} /></span>
                <div className="flex-1">
                  <div className="font-semibold text-brand-dark">{g.title}</div>
                  <Link to="/contact" className="text-sm text-brand-primary hover:text-brand-gold">Enroll <i className="fa-solid fa-arrow-right text-xs" /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
