import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ChevronLeft, UserRound } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSaved(false);
    setError("");
    if (name.trim().length < 2) return setError("Please enter your full name.");
    if (phone && !/^[6-9]\d{9}$/.test(phone))
      return setError("Enter a valid 10-digit Indian mobile number.");

    setSaving(true);
    try {
      await updateProfile({ name: name.trim(), phone: phone.trim() });
      setSaved(true);
    } catch (updateError) {
      setError(
        updateError.message || "Unable to update your profile. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }
  return (
    <div className="container-wide py-10 sm:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700"
      >
        <ChevronLeft size={16} /> Dashboard
      </Link>
      <div className="mt-5 flex items-center gap-4">
        <div className="grid size-14 place-items-center rounded-2xl border border-gold/30 bg-cream text-burgundy-700">
          <UserRound size={25} />
        </div>
        <div>
          <h1 className="font-serif text-3xl font-semibold text-burgundy-900">
            Profile details
          </h1>
          <p className="mt-1 text-sm text-muted">
            Update the contact information associated with your account.
          </p>
        </div>
      </div>
      <form
        onSubmit={submit}
        className="card-luxury mt-8 max-w-2xl p-6 sm:p-8"
      >
        <label className="mb-5 block text-sm font-semibold">
          Full name
          <input
            className="mt-2 w-full rounded-xl border border-beige bg-white px-4 py-3 font-normal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label className="mb-5 block text-sm font-semibold">
          Email address
          <input
            type="email"
            className="mt-2 w-full rounded-xl border border-beige bg-cream px-4 py-3 font-normal text-muted"
            value={user?.email || ""}
            readOnly
          />
          <span className="mt-1 block text-xs font-normal text-muted">
            Email addresses cannot be changed here.
          </span>
        </label>
        <label className="mb-5 block text-sm font-semibold">
          Mobile number
          <input
            className="mt-2 w-full rounded-xl border border-beige bg-white px-4 py-3 font-normal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
        {error && (
          <p role="alert" className="mb-4 text-sm text-red-700">
            {error}
          </p>
        )}
        {saved && (
          <p
            role="status"
            className="mb-4 flex items-center gap-2 text-sm font-medium text-emerald-700"
          >
            <CheckCircle2 size={16} /> Profile updated.
          </p>
        )}
        <button
          type="submit"
          disabled={saving}
          className="btn btn-primary disabled:cursor-wait disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
      </form>
    </div>
  );
}
