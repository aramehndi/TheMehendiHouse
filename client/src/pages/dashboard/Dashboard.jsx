import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Sparkles,
  UserRound,
  Mail,
  Phone,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../lib/api";

const money = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const prettyDate = (value) => {
  if (!value) return "Date not selected";

  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function getDraft() {
  try {
    return JSON.parse(
      sessionStorage.getItem("mehendihouse_booking_draft") || "null",
    );
  } catch {
    return null;
  }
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

export default function Dashboard() {
  const { user, authReady } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [bookingError, setBookingError] = useState("");

  const loadBookings = useCallback(async () => {
    setLoadingBookings(true);
    setBookingError("");

    try {
      const response = await apiRequest("/api/bookings/my-bookings");
      setBookings(Array.isArray(response.bookings) ? response.bookings : []);
    } catch (error) {
      setBookingError(
        error.message || "Unable to load your bookings. Please try again.",
      );
    } finally {
      setLoadingBookings(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;

    if (!user) {
      setBookings([]);
      setLoadingBookings(false);
      return;
    }

    loadBookings();
  }, [authReady, user, loadBookings]);

  const draft = getDraft();
  const latestBooking = bookings[0];

  if (!authReady) {
    return (
      <div className="container-wide py-10">
        <p className="text-muted">Loading your account...</p>
      </div>
    );
  }

  return (
    <div className="container-wide py-10 sm:py-14">
      <div className="rounded-3xl bg-burgundy-900 p-7 text-ivory shadow-[0_20px_60px_rgba(57,16,25,0.16)] sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
          Customer dashboard
        </p>

        <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
          Welcome back, {user?.name?.split(" ")[0] || "there"}!
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
          Your celebrations, bookings and account details — all in one place.
        </p>

        <Link
          to="/booking"
          className="btn mt-6 bg-ivory text-burgundy-900 hover:bg-gold-light"
        >
          Plan a new booking <ArrowRight size={16} />
        </Link>
      </div>

      {/* Customer account information */}
      <section className="card-luxury mt-8 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-burgundy-900">
              Your account
            </h2>
            <p className="mt-1 text-sm text-muted">
              Your registered customer information.
            </p>
          </div>

          <Link
            to="/dashboard/profile"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-cream px-4 py-2 text-sm font-semibold text-burgundy-700 transition-colors hover:bg-sand"
          >
            Edit profile <ArrowRight size={15} />
          </Link>
        </div>

        {user ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3">
              <UserRound className="mt-1 text-burgundy-700" size={20} />
              <div>
                <p className="text-sm text-muted">Full name</p>
                <p className="mt-1 font-semibold text-ink">
                  {user.name || "Not added"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-1 text-burgundy-700" size={20} />
              <div className="min-w-0">
                <p className="text-sm text-muted">Email address</p>
                <p className="mt-1 break-all font-semibold text-ink">
                  {user.email || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-1 text-burgundy-700" size={20} />
              <div>
                <p className="text-sm text-muted">Mobile number</p>
                <p className="mt-1 font-semibold text-ink">
                  {user.phone || "Not added"}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-5 text-sm text-red-600">
            Your account information could not be loaded. Please sign in again.
          </p>
        )}
      </section>

      {/* Dashboard shortcuts */}
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <Link
          to="/dashboard/bookings"
          className="card-luxury group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(57,16,25,0.12)]"
        >
          <CalendarDays className="text-burgundy-700" />
          <h2 className="mt-4 font-serif text-xl font-semibold text-burgundy-900">
            My bookings
          </h2>
          <p className="mt-1 text-sm text-muted">
            View your booking details and status.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
            View bookings <ArrowRight size={15} />
          </span>
        </Link>

        <Link
          to="/dashboard/profile"
          className="card-luxury group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(57,16,25,0.12)]"
        >
          <Sparkles className="text-burgundy-700" />
          <h2 className="mt-4 font-serif text-xl font-semibold text-burgundy-900">
            Profile details
          </h2>
          <p className="mt-1 text-sm text-muted">
            Keep your name and contact details current.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
            Edit profile <ArrowRight size={15} />
          </span>
        </Link>

        <Link
          to="/dashboard/notifications"
          className="card-luxury group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(57,16,25,0.12)]"
        >
          <Clock3 className="text-burgundy-700" />
          <h2 className="mt-4 font-serif text-xl font-semibold text-burgundy-900">
            Notifications
          </h2>
          <p className="mt-1 text-sm text-muted">
            See updates about your booking.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
            View updates <ArrowRight size={15} />
          </span>
        </Link>
      </div>

      {/* Recent booking from MongoDB */}
      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-burgundy-900">
              Recent booking
            </h2>
            <p className="mt-1 text-sm text-muted">
              Your latest booking saved to your account.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={loadBookings}
              disabled={loadingBookings || !user}
              className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700 disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={loadingBookings ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/dashboard/bookings"
              className="text-sm font-semibold text-burgundy-700"
            >
              See all
            </Link>
          </div>
        </div>

        {loadingBookings ? (
          <div className="card-luxury mt-5 p-8 text-center">
            <p className="text-sm text-muted">Loading your bookings...</p>
          </div>
        ) : bookingError ? (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-6">
            <p className="text-sm text-red-700">{bookingError}</p>
            <button
              type="button"
              onClick={loadBookings}
              className="btn btn-primary mt-3"
            >
              Try again
            </button>
          </div>
        ) : latestBooking ? (
          <div className="card-luxury mt-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <StatusBadge status={latestBooking.status} />

                <h3 className="mt-3 text-lg font-bold">
                  {latestBooking.serviceName || "Mehendi booking"}
                </h3>

                <p className="mt-1 text-sm text-muted">
                  {latestBooking.packageName || "Package"} · Reference:{" "}
                  {latestBooking.reference}
                </p>
              </div>

              <p className="font-serif text-2xl font-semibold text-burgundy-800">
                {money(latestBooking.totalPrice)}
              </p>
            </div>

            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin size={15} />
              {latestBooking.city || "Location not added"}
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <CalendarDays size={15} />
              {prettyDate(latestBooking.date)}
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <Clock3 size={15} />
              {latestBooking.time || "Time not selected"}
            </p>

            <p className="mt-4 text-xs leading-5 text-muted">
              This booking is saved on the server. Availability and final
              confirmation are handled by the MehendiHouse team.
            </p>
          </div>
        ) : draft ? (
          <div className="mt-5 rounded-2xl border border-gold/35 bg-cream/60 p-5 sm:p-6">
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
              Browser draft · Not submitted
            </span>

            <h3 className="mt-3 text-lg font-bold">
              {draft.serviceName || draft.service || "Mehendi booking"}
            </h3>

            <p className="mt-1 text-sm text-muted">
              Reference: {draft.reference || "Browser draft"}
            </p>

            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin size={15} />
              {draft.city || "Location not added"}
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <CalendarDays size={15} />
              {prettyDate(draft.date)}
            </p>

            <p className="mt-4 text-xs leading-5 text-muted">
              This is an older browser-only draft. It was not found among the
              bookings returned by the server.
            </p>

            <Link
              to="/booking"
              className="btn btn-primary mt-4"
            >
              Create a booking request
            </Link>
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-beige p-8 text-center">
            <CalendarDays className="mx-auto text-gold-dark" size={30} />

            <h3 className="mt-3 font-serif text-xl font-semibold text-burgundy-900">
              No bookings yet
            </h3>

            <p className="mt-1 text-sm text-muted">
              Your submitted booking requests will appear here.
            </p>

            <Link
              to="/booking"
              className="btn btn-primary mt-4"
            >
              Start booking
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
