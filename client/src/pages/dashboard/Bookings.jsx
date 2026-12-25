import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  Clock3,
  MapPin,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../lib/api";

function readDraft() {
  try {
    return JSON.parse(
      sessionStorage.getItem("mehendihouse_booking_draft") || "null",
    );
  } catch {
    return null;
  }
}

function formatDate(value) {
  if (!value) return "Date not selected";

  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T12:00:00`)
    : new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }) {
  const styles = {
    pending: "bg-amber-50 text-amber-800",
    confirmed: "bg-emerald-50 text-emerald-700",
    cancelled: "bg-red-50 text-red-700",
    completed: "bg-blue-50 text-blue-700",
  };
  const normalized = String(status || "pending").toLowerCase();

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        styles[normalized] || styles.pending
      }`}
    >
      {normalized.charAt(0).toUpperCase() + normalized.slice(1)}
    </span>
  );
}

function BookingCard({ booking }) {
  return (
    <article className="card-luxury p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <StatusBadge status={booking.status} />
          <h2 className="mt-3 font-serif text-xl font-semibold text-burgundy-900">
            {booking.serviceName || "Mehendi booking"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {booking.packageName || "Package"} · Reference:{" "}
            {booking.reference || "Not available"}
          </p>
        </div>
        <p className="font-serif text-xl font-semibold text-burgundy-800">
          ₹{Number(booking.totalPrice || 0).toLocaleString("en-IN")}
        </p>
      </div>

      <div className="mt-5 grid gap-3 border-t border-beige/80 pt-4 text-sm text-muted sm:grid-cols-3">
        <p className="flex items-center gap-2">
          <CalendarDays size={15} className="shrink-0 text-gold-dark" />
          {formatDate(booking.date)}
        </p>
        <p className="flex items-center gap-2">
          <Clock3 size={15} className="shrink-0 text-gold-dark" />
          {booking.time || "Time not selected"}
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={15} className="shrink-0 text-gold-dark" />
          {booking.city || "Location not added"}
        </p>
      </div>
    </article>
  );
}

export default function Bookings() {
  const { authReady, user } = useAuth();
  const draft = readDraft();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await apiRequest("/api/bookings/my-bookings");
      setBookings(Array.isArray(response.bookings) ? response.bookings : []);
    } catch (loadError) {
      setError(
        loadError.message || "Unable to load your bookings. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;

    if (!user) {
      setBookings([]);
      setLoading(false);
      return;
    }

    loadBookings();
  }, [authReady, user, loadBookings]);

  return (
    <div className="container-wide py-10 sm:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700"
      >
        <ChevronLeft size={16} /> Dashboard
      </Link>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow eyebrow-gold">Your account</p>
          <h1 className="font-serif text-4xl font-semibold text-burgundy-900">
            My bookings
          </h1>
          <p className="mt-2 text-sm text-muted">
            View booking requests saved to your account.
          </p>
        </div>
        <button
          type="button"
          onClick={loadBookings}
          disabled={loading || !user}
          className="btn btn-outline disabled:cursor-wait disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="card-luxury mt-7 p-8 text-center text-sm text-muted">
          Loading your bookings...
        </div>
      ) : error ? (
        <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-6">
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
          <button
            type="button"
            onClick={loadBookings}
            className="btn btn-primary mt-4"
          >
            Try again
          </button>
        </div>
      ) : bookings.length > 0 ? (
        <div className="mt-7 grid gap-4">
          {bookings.map((booking) => (
            <BookingCard
              key={booking._id || booking.reference}
              booking={booking}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-2xl border border-dashed border-beige p-10 text-center">
          <CalendarDays
            className="mx-auto text-gold-dark"
            size={32}
            aria-hidden="true"
          />
          <h2 className="mt-3 font-serif text-2xl font-semibold text-burgundy-900">
            No bookings yet
          </h2>
          <p className="mt-2 text-sm text-muted">
            Your submitted booking requests will appear here.
          </p>
          <Link to="/services" className="btn btn-primary mt-5">
            Explore services
            <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {draft && (
        <article className="mt-7 rounded-2xl border border-gold/35 bg-cream/60 p-5 sm:p-6">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-gold-dark">
            Browser draft · Not submitted
          </span>
          <h2 className="mt-3 font-serif text-xl font-semibold text-burgundy-900">
            {draft.serviceName || draft.service || "Mehendi booking"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            This draft is stored in this browser only; it has not been
            submitted to the booking system.
          </p>
          <Link to="/booking" className="btn btn-outline mt-4">
            Continue booking
            <ArrowRight size={15} />
          </Link>
        </article>
      )}
    </div>
  );
}
