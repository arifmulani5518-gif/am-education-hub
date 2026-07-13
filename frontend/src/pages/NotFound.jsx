import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] grid place-items-center bg-brand-cream">
      <div className="text-center px-6" data-testid="not-found">
        <div className="display-serif text-7xl font-extrabold text-brand-dark">404</div>
        <p className="mt-3 text-brand-mute">The page you&apos;re looking for has graduated already.</p>
        <Link to="/" className="btn-primary mt-6 inline-flex">Back Home <i className="fa-solid fa-house" /></Link>
      </div>
    </section>
  );
}
