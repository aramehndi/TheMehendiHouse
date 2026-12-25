import { Link } from "react-router-dom";
import { Bell, ChevronLeft, Heart, MapPin, Star } from "lucide-react";
function SimplePage({ title, description, icon: Icon }) {
  return (
    <div className="container-wide py-10 sm:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700"
      >
        <ChevronLeft size={16} /> Dashboard
      </Link>
      <div className="card-luxury mt-6 max-w-3xl p-7 sm:p-10">
        <div className="grid size-12 place-items-center rounded-2xl border border-gold/30 bg-cream text-burgundy-700">
          <Icon size={23} />
        </div>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-burgundy-900">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
        <div className="mt-6 rounded-xl border border-gold/25 bg-cream p-4 text-xs leading-5 text-muted">
          This section is a frontend placeholder. Saving addresses, posting
          reviews and delivering notifications will be connected to the backend
          in a later step.
        </div>
      </div>
    </div>
  );
}
export function Addresses() {
  return (
    <SimplePage
      title="Saved addresses"
      description="Your event locations will be easy to reuse here."
      icon={MapPin}
    />
  );
}
export function Reviews() {
  return (
    <SimplePage
      title="My reviews"
      description="After your event, you will be able to rate your artist and share feedback here."
      icon={Star}
    />
  );
}
export function Notifications() {
  return (
    <SimplePage
      title="Notifications"
      description="Booking confirmations, reminders and updates will appear here when notifications are connected."
      icon={Bell}
    />
  );
}
