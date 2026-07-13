import { Link } from "react-router-dom";
import { LANGUAGES } from "@/constants/site";
import PageHeader from "@/components/PageHeader";

export default function Languages() {
  return (
    <div>
      <PageHeader title="Foreign & Regional Languages" subtitle="Open doors across countries — learn from certified language instructors with live conversation practice." crumb="Languages" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LANGUAGES.map((l, i) => (
              <div key={l.name} className="lift rounded-2xl border border-brand-line bg-brand-cream p-6 relative overflow-hidden" data-aos="fade-up" data-aos-delay={i*70} data-testid={`language-card-${l.name.toLowerCase()}`}>
                <div className="absolute -top-8 -right-8 text-[7rem] opacity-10 select-none">{l.flag}</div>
                <div className="flex items-center gap-3">
                  <span className="text-3xl" aria-hidden>{l.flag}</span>
                  <h3 className="display-serif text-2xl font-bold text-brand-dark">{l.name}</h3>
                </div>
                <p className="mt-3 text-sm text-brand-mute leading-relaxed">{l.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="text-xs uppercase tracking-widest text-brand-primary font-semibold">
                    <i className="fa-regular fa-clock mr-2" /> {l.duration}
                  </div>
                  <Link to="/contact" className="btn-primary !px-5 !py-2 text-xs" data-testid={`language-enroll-${l.name.toLowerCase()}`}>Enroll</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
