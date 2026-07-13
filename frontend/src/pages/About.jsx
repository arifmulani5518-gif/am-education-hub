import CountUp from "react-countup";
import PageHeader from "@/components/PageHeader";
import { STATS, FOUNDER, FOUNDER_SRC, ABOUT_PILLARS, LOGO_SRC } from "@/constants/site";

export default function About() {
  return (
    <div>
      <PageHeader title="About AM Group of Education" subtitle="A modern coaching institute with old-school discipline and new-age tools — built to help every learner lead tomorrow." crumb="About" />

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7" data-aos="fade-right">
            <span className="kicker">About the Institute</span>
            <h2 className="display-serif mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark leading-tight">
              Where quality education meets <span className="text-brand-primary">personal mentorship</span>.
            </h2>
            <div className="mt-5 space-y-4 text-brand-mute leading-relaxed">
              <p>
                AM Group of Education is a premium coaching institute built on a simple belief — every student deserves an experienced mentor, modern resources, and a learning environment designed for results. We bring School Coaching, Competitive Exam Preparation, Language Courses, and IT Skills under one roof.
              </p>
              <p>
                From the first day of enrolment, every learner gets a personalised roadmap, weekly assessments, and one-on-one doubt sessions. Our smart classrooms, curated study material, and modern teaching methods have helped thousands of students achieve academic excellence and unlock life-changing career opportunities.
              </p>
              <p>
                Whether you are preparing for boards, NEET/JEE, UPSC/MPSC, government exams, a new language, or your first programming project — you'll find mentors here who genuinely care about your success.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5" data-aos="fade-left">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-brand-cream border border-brand-line shadow-[0_30px_80px_-40px_rgba(78,52,46,.5)]">
              <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1200&q=85" alt="Library" className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-brand-line rounded-2xl px-4 py-3 flex items-center gap-3">
                <img src={LOGO_SRC} alt="AM Group" className="w-10 h-10 rounded-full ring-2 ring-brand-gold object-cover" />
                <div className="leading-tight">
                  <div className="text-[10px] uppercase tracking-widest text-brand-primary font-semibold">Since Day One</div>
                  <div className="text-sm font-bold text-brand-dark">Trusted by 10,000+ students</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ABOUT_PILLARS.map((p, i) => (
              <div key={p.title} className="lift rounded-2xl border border-brand-line bg-brand-cream p-6" data-aos="fade-up" data-aos-delay={i*50} data-testid={`about-pillar-${i}`}>
                <span className="w-12 h-12 rounded-xl bg-brand-primary text-brand-gold grid place-items-center">
                  <i className={`fa-solid fa-${p.icon} text-lg`} />
                </span>
                <h3 className="mt-4 font-semibold text-brand-dark">{p.title}</h3>
                <p className="mt-2 text-sm text-brand-mute leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="py-14 bg-brand-cream">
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

      {/* MEET OUR FOUNDER — simplified: photo + name + designation, bio below */}
      <section className="py-20 bg-white" data-testid="founder-section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="kicker mx-auto">Leadership</span>
            <h2 className="display-serif mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark">Meet Our Founder</h2>
          </div>

          <div className="mt-14 flex flex-col items-center">
            {/* Premium photo card */}
            <div className="relative w-full max-w-md" data-aos="zoom-in">
              <div className="rounded-[28px] p-2 bg-gradient-to-br from-brand-gold via-brand-primary to-brand-dark shadow-[0_40px_100px_-40px_rgba(78,52,46,.7)]">
                <div className="relative rounded-[22px] overflow-hidden bg-brand-cream aspect-[4/5]">
                  <img
                    src={FOUNDER_SRC}
                    alt={FOUNDER.name}
                    className="w-full h-full object-cover object-top select-none"
                    style={{ imageRendering: "auto", filter: "contrast(1.05) saturate(1.05)" }}
                    draggable={false}
                    data-testid="founder-photo"
                  />
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[86%]">
                <div className="bg-white border border-brand-line rounded-2xl shadow-xl px-5 py-4 text-center">
                  <div className="display-serif text-2xl font-bold text-brand-dark">{FOUNDER.name}</div>
                  <div className="mt-1 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-brand-primary">
                    <i className="fa-solid fa-crown text-brand-gold" /> Founder &amp; CEO
                  </div>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div className="mt-16 max-w-3xl text-center" data-aos="fade-up">
              <div className="space-y-4 text-brand-mute leading-relaxed">
                {FOUNDER.bio.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-lg text-brand-ink" : ""}>{p}</p>
                ))}
              </div>

              <div className="mt-10 inline-flex items-center gap-3 rounded-full bg-brand-cream border border-brand-line px-5 py-2">
                <i className="fa-solid fa-quote-left text-brand-gold" />
                <span className="text-sm font-medium text-brand-dark">Every student deserves the right mentor.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
