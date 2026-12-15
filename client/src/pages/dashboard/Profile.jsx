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
  function submit(e) {
    e.preventDefault();
    setSaved(false);
    setError("");
    if (name.trim().length < 2) return setError("Please enter your full name.");
    if (phone && !/^[6-9]\d{9}$/.test(phone))
      return setError("Enter a valid 10-digit Indian mobile number.");
    updateProfile({ name: name.trim(), phone: phone.trim() });
    setSaved(true);
  }
  return (
    <div className="container-page py-10 sm:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
      >
        <ChevronLeft size={16} /> Dashboard
      </Link>
      <div className="mt-5 flex items-center gap-4">
        <div className="grid size-14 place-items-center rounded-2xl bg-brand-100 text-brand-700">
          <UserRound size={25} />
        </div>
        <div>
          <h1 className="display-font text-3xl font-bold">Profile details</h1>
          <p className="mt-1 text-sm text-muted">
            Update the contact information for your demo account.
          </p>
        </div>
      </div>
      <form
        onSubmit={submit}
        className="mt-8 max-w-xl rounded-2xl border border-stone-200 p-6 sm:p-8"
      >
        <label className="mb-5 block text-sm font-semibold">
          Full name
          <input
            className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-normal outline-none focus:border-brand-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label className="mb-5 block text-sm font-semibold">
          Email address
          <input
            className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 font-normal text-muted"
            value={user?.email || ""}
            readOnly
          />
          <span className="mt-1 block text-xs font-normal text-muted">
            Email changes are not available in this demo.
          </span>
        </label>
        <label className="mb-5 block text-sm font-semibold">
          Mobile number
          <input
            className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-normal outline-none focus:border-brand-500"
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
            className="mb-4 flex items-center gap-2 text-sm text-green-700"
          >
            <CheckCircle2 size={16} /> Profile updated in this browser.
          </p>
        )}
        <button className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700">
          Save changes
        </button>
      </form>
    </div>
  );
}
