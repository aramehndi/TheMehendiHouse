import { Link } from "react-router-dom";

export default function BookingPlaceholder() {
  return (
    <section className="container-page py-24">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
        Booking
      </p>
      <h1 className="display-font mt-2 text-5xl font-bold">
        Booking wizard coming next
      </h1>
      <p className="mt-4 max-w-xl leading-7 text-muted">
        The service pages now pass the selected service and package into the
        future booking flow. We will build the complete multi-step booking
        wizard after the main discovery pages.
      </p>
      <Link
        to="/services"
        className="mt-7 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white"
      >
        Back to services
      </Link>
    </section>
  );
}
