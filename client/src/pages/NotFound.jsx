import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page py-28 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
        404
      </p>
      <h1 className="display-font mt-3 text-5xl font-bold">Page not found</h1>
      <Link
        to="/"
        className="mt-7 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white"
      >
        Back to home
      </Link>
    </section>
  );
}
