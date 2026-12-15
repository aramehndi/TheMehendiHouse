import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Leaf,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode = "login" }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (key) => (event) => {
    setForm((current) => ({
      ...current,
      [key]: event.target.value,
    }));
  };

  async function submit(event) {
    event.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();

    if (isRegister && name.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    if (isRegister && !/^[6-9]\d{9}$/.test(phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (form.password.length < 8 || form.password.length > 72) {
      setError("Password must contain 8–72 characters.");
      return;
    }

    if (isRegister && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      if (isRegister) {
        await register({
          name,
          email,
          phone,
          password: form.password,
        });
      } else {
        await login({
          email,
          password: form.password,
        });
      }

      // Return to the page the user originally requested,
      // or go to the dashboard by default.
      const requestedPath = location.state?.from?.pathname;
      const target =
        requestedPath &&
        requestedPath !== "/login" &&
        requestedPath !== "/register"
          ? requestedPath
          : "/dashboard";

      navigate(target, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to authenticate. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 pl-11 text-sm outline-none transition placeholder:text-stone-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

  return (
    <section className="min-h-[78vh] bg-sand px-4 py-10 sm:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-stone-900/5 md:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden min-h-[590px] overflow-hidden bg-brand-900 p-10 text-white md:flex md:flex-col md:justify-between">
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=85)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-brand-900/80 via-brand-900/55 to-brand-900" />

          <div className="relative">
            <div className="mb-8 flex size-12 items-center justify-center rounded-2xl bg-white/15">
              <Leaf size={24} />
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brand-200">
              Beautiful moments, made personal
            </p>

            <h2 className="display-font max-w-sm text-4xl leading-tight">
              Your celebration deserves beautiful mehndi.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">
              Find trusted artists, explore designs and keep every booking
              detail in one place.
            </p>
          </div>

          <div className="relative space-y-4 text-sm text-white/85">
            <p className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-brand-200" />
              Explore artists and signature styles
            </p>

            <p className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-brand-200" />
              Manage your booking details
            </p>

            <p className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-brand-200" />A simpler way
              to plan your event
            </p>
          </div>
        </aside>

        <div className="p-6 sm:p-10 lg:p-12">
          <Link
            to="/"
            className="display-font text-xl font-bold text-brand-700 md:hidden"
          >
            MehandiHouse
          </Link>

          <div className="mt-5 md:mt-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
              {isRegister ? "Join MehandiHouse" : "Welcome back"}
            </p>

            <h1 className="display-font mt-2 text-3xl font-bold text-ink">
              {isRegister ? "Create your account" : "Sign in to your account"}
            </h1>

            <p className="mt-2 text-sm leading-6 text-muted">
              {isRegister
                ? "Save your details and keep your celebrations organised."
                : "Your next beautiful celebration is just a few clicks away."}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={submit} className="mt-7 space-y-4">
            {isRegister && (
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-ink">
                  Full name
                </span>

                <span className="relative block">
                  <UserRound
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    className={inputClass}
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={update("name")}
                    required
                  />
                </span>
              </label>
            )}

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">
                Email address
              </span>

              <span className="relative block">
                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  className={inputClass}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={update("email")}
                  required
                />
              </span>
            </label>

            {isRegister && (
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-ink">
                  Mobile number
                </span>

                <span className="relative block">
                  <Phone
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    className={inputClass}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={update("phone")}
                    required
                  />
                </span>
              </label>
            )}

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">
                Password
              </span>

              <span className="relative block">
                <LockKeyhole
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                  className={`${inputClass} pr-12`}
                  type={showPassword ? "text" : "password"}
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={update("password")}
                  required
                  minLength={8}
                  maxLength={72}
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted hover:bg-stone-100"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>

            {isRegister && (
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-ink">
                  Confirm password
                </span>

                <span className="relative block">
                  <LockKeyhole
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    className={inputClass}
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={update("confirmPassword")}
                    required
                    minLength={8}
                    maxLength={72}
                  />
                </span>
              </label>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy
                ? "Please wait..."
                : isRegister
                  ? "Create account"
                  : "Sign in"}
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            {isRegister ? "Already have an account?" : "New to MehandiHouse?"}{" "}
            <Link
              className="font-bold text-brand-700 hover:underline"
              to={isRegister ? "/login" : "/register"}
            >
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>

          <p className="mt-7 rounded-xl bg-sand px-4 py-3 text-xs leading-5 text-muted">
            Your account is protected by password hashing and server-side
            authentication.
          </p>
        </div>
      </div>
    </section>
  );
}
