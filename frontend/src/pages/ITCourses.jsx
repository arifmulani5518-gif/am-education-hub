import { Link } from "react-router-dom";
import { IT_COURSES } from "@/constants/site";
import PageHeader from "@/components/PageHeader";

export default function ITCourses() {
  return (
    <div>
      <PageHeader title="IT & Programming Courses" subtitle="From your first line of code to confidently building real projects — beginner-friendly tracks taught by working developers." crumb="IT Courses" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {IT_COURSES.map((c, i) => (
              <div key={c.name} className="lift relative rounded-2xl border border-brand-line bg-brand-cream p-6 overflow-hidden" data-aos="fade-up" data-aos-delay={i*60} data-testid={`it-card-${c.name.replace(/\s+/g,'-').toLowerCase()}`}>
                <div className="flex items-center justify-between">
                  <span className="w-14 h-14 rounded-2xl bg-brand-dark text-brand-gold grid place-items-center text-2xl">
                    <i className={`${c.brand ? "fa-brands" : "fa-solid"} fa-${c.icon}`} />
                  </span>
                  <span className="text-xs uppercase tracking-widest font-semibold text-brand-primary bg-brand-gold/15 rounded-full px-3 py-1">{c.level}</span>
                </div>
                <h3 className="mt-4 display-serif text-2xl font-bold text-brand-dark">{c.name}</h3>
                <p className="mt-2 text-sm text-brand-mute leading-relaxed">{c.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="text-xs uppercase tracking-widest text-brand-primary font-semibold"><i className="fa-regular fa-clock mr-2" />{c.duration}</div>
                  <Link to="/contact" className="btn-primary !px-5 !py-2 text-xs" data-testid={`it-enroll-${c.name.replace(/\s+/g,'-').toLowerCase()}`}>Enroll</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
