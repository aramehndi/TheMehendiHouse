import { Link } from "react-router-dom";
import { CalendarDays, ChevronLeft, MapPin } from "lucide-react";
function readDraft() {
  try {
    return JSON.parse(
      sessionStorage.getItem("mehandihouse_booking_draft") || "null",
    );
  } catch {
    return null;
  }
}
export default function Bookings() {
  const draft = readDraft();
  return (
    <div className="container-page py-10 sm:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
      >
        <ChevronLeft size={16} /> Dashboard
      </Link>
      <h1 className="display-font mt-4 text-3xl font-bold">My bookings</h1>
      <p className="mt-2 text-sm text-muted">
        Check the booking drafts saved in this browser.
      </p>
      {draft ? (
        <article className="mt-7 rounded-2xl border border-stone-200 p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                Demo draft
              </span>
              <h2 className="mt-3 text-xl font-bold">
                {draft.serviceName || draft.service || "Mehandi booking"}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {draft.reference || "No reference number"}
              </p>
            </div>
            <p className="text-lg font-bold text-brand-700">
              {draft.total
                ? `₹${Number(draft.total).toLocaleString("en-IN")}`
                : "Price estimate"}
            </p>
          </div>
          <div className="mt-5 grid gap-3 text-sm text-muted sm:grid-cols-2">
            <p className="flex items-center gap-2">
              <CalendarDays size={16} />
              {draft.date || "Date not selected"}
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={16} />
              {draft.city || "Location not added"}
            </p>
          </div>
          <p className="mt-5 rounded-xl bg-sand p-4 text-xs leading-5 text-muted">
            This demo draft is not a confirmed booking. The backend in a future
            step will store bookings securely and provide real statuses.
          </p>
        </article>
      ) : (
        <div className="mt-7 rounded-2xl border border-dashed border-stone-300 p-10 text-center">
          <CalendarDays className="mx-auto text-stone-400" size={32} />
          <h2 className="mt-3 font-bold">Nothing booked yet</h2>
          <p className="mt-2 text-sm text-muted">
            Browse our services to plan your event.
          </p>
          <Link
            to="/services"
            className="mt-5 inline-flex rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white"
          >
            Explore services
          </Link>
        </div>
      )}
    </div>
  );
}
