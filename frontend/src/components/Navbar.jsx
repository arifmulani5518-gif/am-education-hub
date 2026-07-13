import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { LOGO_SRC } from "@/constants/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/languages", label: "Languages" },
  { to: "/it-courses", label: "IT Courses" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_-15px_rgba(78,52,46,.25)] border-b border-brand-line/70"
          : "bg-white/70 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group" data-testid="logo-link">
          <img src={LOGO_SRC} alt="AM Group of Education" className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-gold shadow-md group-hover:scale-105 transition-transform" />
          <div className="leading-tight hidden sm:block">
            <div className="display-serif text-lg font-bold text-brand-dark">AM Group</div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-brand-light">of Education</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) =>
                `nav-link text-sm font-medium text-brand-ink hover:text-brand-primary transition-colors ${isActive ? "active text-brand-primary" : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link to="/contact" className="btn-primary" data-testid="nav-enroll-btn">
            Enroll Now <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>

        <button
          data-testid="nav-mobile-toggle"
          className="lg:hidden w-11 h-11 rounded-lg border border-brand-line bg-white text-brand-dark"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
        </button>
      </div>

      <div className={`lg:hidden overflow-hidden transition-[max-height] duration-500 ${open ? "max-h-[640px]" : "max-h-0"}`}>
        <div className="px-4 pb-6 pt-2 bg-white/95 backdrop-blur border-t border-brand-line">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={({ isActive }) =>
                    `block py-3 border-b border-brand-line/60 text-brand-ink ${isActive ? "text-brand-primary font-semibold" : ""}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-primary mt-4 w-full" data-testid="mobile-nav-enroll-btn">
            Enroll Now <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </div>
    </header>
  );
}
