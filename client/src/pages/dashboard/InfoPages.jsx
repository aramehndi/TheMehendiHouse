import { Link } from "react-router-dom";
import { Bell, ChevronLeft, Heart, MapPin, Star } from "lucide-react";
function SimplePage({ title, description, icon: Icon }) {
  return (
    <div className="container-page py-10 sm:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
      >
        <ChevronLeft size={16} /> Dashboard
      </Link>
      <div className="mt-6 max-w-2xl rounded-3xl border border-stone-200 p-8 sm:p-10">
        <div className="grid size-12 place-items-center rounded-2xl bg-brand-100 text-brand-700">
          <Icon size={23} />
        </div>
        <h1 className="display-font mt-5 text-3xl font-bold">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
        <div className="mt-6 rounded-xl bg-sand p-4 text-xs leading-5 text-muted">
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
