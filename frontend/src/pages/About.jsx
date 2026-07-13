import CountUp from "react-countup";
import PageHeader from "@/components/PageHeader";
import { STATS, FOUNDER, FOUNDER_SRC } from "@/constants/site";

export default function About() {
  return (
    <div>
      <PageHeader title="About AM Group of Education" subtitle="A modern coaching institute with old-school discipline and new-age tools — built to help every learner lead tomorrow." crumb="About" />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div data-aos="fade-right">
            <span className="kicker">Our Story</span>
            <h2 className="display-serif mt-3 text-3xl sm:text-4xl font-bold text-brand-dark">Where Mentorship Meets Mastery</h2>
            <p className="mt-4 text-brand-mute leading-relaxed">
              AM Group of Education started with one belief — every student deserves a mentor who genuinely cares.
              Today, we run premium coaching across School Education, Competitive Exams, Languages, and IT Skills under one roof.
            </p>
            <p className="mt-3 text-brand-mute leading-relaxed">
              Our hybrid classrooms blend warm in-person teaching with modern digital tools — so you can revise, practice, and learn at your own pace.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-brand-cream border border-brand-line p-5">
                <i className="fa-solid fa-bullseye text-brand-gold text-2xl" />
                <h4 className="mt-3 font-semibold text-brand-dark">Our Mission</h4>
                <p className="text-sm text-brand-mute mt-1">Make premium coaching accessible, personal, and outcome-driven.</p>
              </div>
              <div className="rounded-2xl bg-brand-cream border border-brand-line p-5">
                <i className="fa-solid fa-eye text-brand-gold text-2xl" />
                <h4 className="mt-3 font-semibold text-brand-dark">Our Vision</h4>
                <p className="text-sm text-brand-mute mt-1">Empower 1,00,000 students to lead in their chosen field by 2030.</p>
              </div>
            </div>
          </div>
          <div data-aos="fade-left">
            <div className="rounded-3xl overflow-hidden relative aspect-[5/6]">
              <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1200&q=80" alt="Library" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS strip */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white border border-brand-line p-6 text-center">
                <i className={`fa-solid fa-${s.icon} text-brand-gold text-2xl`} />
                <div className="display-serif text-3xl font-extrabold text-brand-dark mt-2">
                  <CountUp end={s.value} duration={2.6} suffix={s.suffix} separator="," enableScrollSpy scrollSpyOnce />
                </div>
                <div className="text-xs uppercase tracking-widest text-brand-mute mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET OUR FOUNDER */}
      <section className="py-20 bg-white" data-testid="founder-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="kicker mx-auto">Leadership</span>
            <h2 className="display-serif mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark">Meet Our Founder &amp; CEO</h2>
          </div>

          <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
            {/* Left content (desktop) — will appear below on mobile via order-2 */}
            <div className="lg:col-span-7 order-2 lg:order-1 space-y-6" data-aos="fade-right">
              <div>
                <h3 className="display-serif text-4xl sm:text-5xl font-extrabold text-brand-dark">{FOUNDER.name}</h3>
                <div className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-brand-primary bg-brand-gold/20 rounded-full px-4 py-1.5">
                  <i className="fa-solid fa-crown text-brand-gold" /> {FOUNDER.role}
                </div>
              </div>

              <div className="space-y-3">
                {FOUNDER.bio.map((p, i) => (
                  <p key={i} className="text-brand-mute leading-relaxed">{p}</p>
                ))}
              </div>

              <div className="rounded-2xl bg-brand-cream border border-brand-line p-6">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-brand-primary text-brand-gold grid place-items-center"><i className="fa-solid fa-graduation-cap" /></span>
                  <h4 className="font-semibold text-brand-dark">Academic Qualifications</h4>
                </div>
                <ul className="mt-4 grid sm:grid-cols-2 gap-2">
                  {FOUNDER.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-2 text-sm text-brand-ink">
                      <i className="fa-solid fa-check text-brand-gold mt-1" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-brand-cream border border-brand-line p-6">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-brand-primary text-brand-gold grid place-items-center"><i className="fa-solid fa-landmark" /></span>
                  <h4 className="font-semibold text-brand-dark">Civil Services Journey</h4>
                </div>
                <div className="mt-3 space-y-2 text-sm text-brand-mute leading-relaxed">
                  {FOUNDER.civil.map((p, i) => (<p key={i}>{p}</p>))}
                </div>
              </div>

              <div className="rounded-2xl border border-brand-gold/60 bg-brand-dark text-white p-6 relative overflow-hidden">
                <i className="fa-solid fa-quote-left text-brand-gold/30 text-5xl absolute top-4 left-4" />
                <div className="relative pl-10">
                  <div className="text-xs uppercase tracking-[0.25em] text-brand-gold font-semibold">Leadership Philosophy</div>
                  <p className="mt-2 text-lg leading-relaxed">{FOUNDER.philosophy}</p>
                </div>
              </div>

              <div className="rounded-2xl bg-brand-cream border border-brand-line p-6">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-brand-primary text-brand-gold grid place-items-center"><i className="fa-solid fa-compass" /></span>
                  <h4 className="font-semibold text-brand-dark">Vision — Under his leadership, AM Group of Education is committed to:</h4>
                </div>
                <div className="mt-4 grid sm:grid-cols-2 gap-2">
                  {FOUNDER.vision.map((v) => (
                    <div key={v} className="flex items-center gap-2 text-sm text-brand-ink bg-white border border-brand-line rounded-lg px-3 py-2">
                      <i className="fa-solid fa-star text-brand-gold" /> {v}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right image — becomes top on mobile via order-1 */}
            <div className="lg:col-span-5 order-1 lg:order-2 lg:sticky lg:top-28" data-aos="fade-left">
              <div className="relative rounded-3xl p-2 bg-gradient-to-br from-brand-gold via-brand-primary to-brand-dark shadow-[0_40px_100px_-40px_rgba(78,52,46,.6)]">
                <div className="relative rounded-[22px] overflow-hidden bg-brand-cream aspect-[4/5]">
                  <img
                    src={FOUNDER_SRC}
                    alt={FOUNDER.name}
                    className="w-full h-full object-cover object-top"
                    draggable={false}
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-brand-line">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-full bg-brand-primary text-brand-gold grid place-items-center"><i className="fa-solid fa-user-tie" /></span>
                      <div>
                        <div className="font-semibold text-brand-dark text-sm">{FOUNDER.name}</div>
                        <div className="text-[11px] tracking-widest uppercase text-brand-primary">Founder &amp; CEO</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-brand-cream border border-brand-line p-5 text-center">
                <div className="text-xs uppercase tracking-[0.25em] text-brand-primary font-semibold">Twice UPSC Interview Appeared</div>
                <div className="mt-1 text-sm text-brand-mute">Civil Services experience • Strategic Mentor</div>
              </div>
            </div>
          </div>

          {/* Premium Quote below profile */}
          <div className="mt-16 relative rounded-3xl bg-gradient-to-br from-brand-cream to-white border border-brand-gold/50 p-8 sm:p-12 text-center overflow-hidden" data-aos="zoom-in-up" data-testid="founder-quote">
            <i className="fa-solid fa-quote-left absolute top-4 left-6 text-6xl text-brand-gold/20" />
            <i className="fa-solid fa-quote-right absolute bottom-4 right-6 text-6xl text-brand-gold/20" />
            <p className="display-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-dark leading-snug max-w-4xl mx-auto">
              &ldquo;{FOUNDER.quote}&rdquo;
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <span className="w-10 h-0.5 bg-brand-gold" />
              <div className="text-sm uppercase tracking-[0.3em] text-brand-primary font-semibold">{FOUNDER.name}</div>
              <span className="w-10 h-0.5 bg-brand-gold" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
