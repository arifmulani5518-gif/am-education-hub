import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { STATS_HERO, WHY_US, HERO_IMG, LOGO_SRC } from "@/constants/site";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[94vh] flex items-center overflow-hidden" data-testid="hero-section">
        <img src={HERO_IMG} alt="Modern classroom with engaged students" className="absolute inset-0 w-full h-full object-cover" />
        {/* Dark, warm overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/90 via-brand-primary/70 to-brand-dark/90" />
        <div className="absolute inset-0 bg-brand-ink/25" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
          <span className="kicker text-brand-gold" data-aos="fade-up">Learn Today, Lead Tomorrow</span>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12" data-aos="fade-up" data-aos-delay="100">
            <img
              src={LOGO_SRC}
              alt="AM Group of Education Logo"
              className="h-40 sm:h-48 lg:h-56 w-auto object-contain drop-shadow-2xl animate-float-slow shrink-0"
            />
            <h1 className="display-serif text-5xl sm:text-7xl lg:text-8xl xl:text-[7.5rem] font-extrabold text-white leading-[0.98] tracking-tight drop-shadow-2xl">
              Welcome to <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-brand-gold via-yellow-200 to-brand-gold bg-clip-text text-transparent">AM Group</span>
              <br />
              <span className="bg-gradient-to-r from-brand-gold via-yellow-200 to-brand-gold bg-clip-text text-transparent">of Education</span>
            </h1>
          </div>

          <p className="mt-10 text-lg lg:text-2xl text-white/90 max-w-3xl leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            One Institute for School Education, Competitive Exams, Languages &amp; IT Skills — taught by mentors who genuinely care about your success.
          </p>
          <div className="mt-10 flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="300">
            <Link to="/contact" className="btn-primary !text-base !px-10 !py-4" data-testid="hero-enroll-btn">Enroll Now <i className="fa-solid fa-arrow-right" /></Link>
            <Link to="/contact" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-brand-dark !text-base !px-10 !py-4" data-testid="hero-contact-btn">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* STATISTICS — 4 cards immediately after hero */}
      <section className="relative -mt-20 z-20 px-4 sm:px-6 lg:px-8" data-testid="stats-section">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS_HERO.map((s, i) => (
            <div
              key={s.label}
              data-aos="zoom-in-up"
              data-aos-delay={i*100}
              className="group relative overflow-hidden rounded-2xl bg-white border border-brand-line shadow-[0_25px_60px_-20px_rgba(78,52,46,.35)] p-5 sm:p-6 lift"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-gold/10 blur-2xl group-hover:bg-brand-gold/25 transition-colors" />
              <div className="relative">
                <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-dark text-brand-gold grid place-items-center shadow-lg mb-3">
                  <i className={`fa-solid fa-${s.icon} text-xl sm:text-2xl`} />
                </span>
                <div className="display-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark leading-none">
                  <CountUp end={s.value} duration={2.6} suffix={s.suffix} separator="," enableScrollSpy scrollSpyOnce />
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-brand-mute mt-2 font-semibold">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SPOKEN ENGLISH HIGHLIGHT */}
      <section className="relative py-24 mt-20 bg-brand-cream" data-testid="spoken-english-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative grid lg:grid-cols-12 gap-10 items-center rounded-3xl p-8 sm:p-12 bg-white border border-brand-line shadow-[0_30px_80px_-40px_rgba(78,52,46,.45)] overflow-hidden">
            <div className="absolute -right-24 -bottom-24 w-[420px] h-[420px] rounded-full bg-brand-gold/10 blur-3xl" />
            <div className="lg:col-span-7 relative z-10" data-aos="fade-right">
              <span className="kicker">Premium Program</span>
              <h2 className="display-serif mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark">Spoken English Classes</h2>
              <p className="mt-3 text-brand-mute">Become Fluent &amp; Confident in English Communication.</p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Basic to Advanced","Grammar","Vocabulary","Public Speaking","Interview Preparation","Personality Development"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-brand-ink">
                    <span className="w-7 h-7 rounded-full bg-brand-gold/15 text-brand-primary grid place-items-center">
                      <i className="fa-solid fa-check text-xs" />
                    </span>
                    <span className="font-medium">{f}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="btn-primary mt-8" data-testid="spoken-english-join-btn">
                Join Spoken English <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
            <div className="lg:col-span-5 relative z-10" data-aos="fade-left">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <img alt="English class" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-xl p-4 border border-brand-line">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-brand-primary text-white grid place-items-center"><i className="fa-solid fa-microphone" /></span>
                    <div>
                      <div className="font-semibold text-brand-dark text-sm">Live + Recorded Sessions</div>
                      <div className="text-xs text-brand-mute">Speak with confidence in 90 days</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-white" data-testid="why-us-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="kicker mx-auto">Why Choose Us</span>
            <h2 className="display-serif mt-3 text-3xl sm:text-4xl font-bold text-brand-dark">Built for Results, Designed for Care</h2>
            <p className="mt-3 text-brand-mute">Eight pillars that make AM Group of Education a trusted name across Maharashtra.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((w, i) => (
              <div key={w.title} className="lift rounded-2xl border border-brand-line bg-brand-cream p-6" data-aos="fade-up" data-aos-delay={i*60}>
                <span className="w-12 h-12 rounded-xl bg-brand-primary text-brand-gold grid place-items-center">
                  <i className={`fa-solid fa-${w.icon} text-lg`} />
                </span>
                <h3 className="mt-4 font-semibold text-brand-dark">{w.title}</h3>
                <p className="mt-2 text-sm text-brand-mute leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-16 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8 items-center">
          <h3 className="display-serif text-3xl font-bold lg:col-span-2">Ready to start your journey with mentors who care?</h3>
          <div className="flex gap-3 lg:justify-end">
            <Link to="/courses" className="btn-outline !border-brand-gold !text-brand-gold hover:!bg-brand-gold hover:!text-brand-dark">Browse Courses</Link>
            <Link to="/contact" className="btn-primary !bg-brand-gold !text-brand-dark hover:!bg-white">Book Demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
