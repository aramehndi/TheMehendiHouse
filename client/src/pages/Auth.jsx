import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Flower2,
  LockKeyhole,
  Mail,
  MessageCircle,
  Phone,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import GalleryCredit from "../components/gallery/GalleryCredit";
import { galleryItems } from "../data/gallery";

const authImage = galleryItems[3];

export default function Auth({ mode = "login" }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useAuth();

  const [accountType, setAccountType] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneLoginOpen, setPhoneLoginOpen] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleEmailAuth(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = isRegister
        ? await register({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            password,
          })
        : await login({
            email: email.trim(),
            password,
          });

      const destination =
        location.state?.from ||
        (isRegister
          ? "/dashboard"
          : response.user?.role === "admin"
            ? "/admin"
            : "/dashboard");

      navigate(destination, { replace: true });
    } catch (authError) {
      setError(
        authError.message ||
          `Unable to ${isRegister ? "create your account" : "sign in"}. Please try again.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleSendOtp(event) {
    event.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError(
      "WhatsApp OTP service is not connected yet. Please use email and password.",
    );
  }

  function handleGoogleLogin() {
    setError("Google authentication is not connected yet.");
  }

  return (
    <section className="section section-cream">
      <div className="container-wide">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-beige/80 bg-ivory shadow-[0_24px_70px_rgba(57,16,25,0.12)] lg:grid-cols-[0.9fr_1.1fr]">
          <figure className="relative hidden min-h-[680px] overflow-hidden bg-burgundy-900 lg:block">
            <img
              src={authImage.src}
              alt={authImage.alt}
              width={authImage.width}
              height={authImage.height}
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/90 via-burgundy-950/15 to-burgundy-950/10" />
            <figcaption className="absolute inset-x-8 bottom-8 text-ivory">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                The art of celebration
              </p>
              <p className="mt-3 max-w-sm font-serif text-4xl leading-tight">
                Make space for the moments that matter.
              </p>
              <GalleryCredit
                item={authImage}
                dark
                className="mt-4 text-[9px]"
              />
            </figcaption>
          </figure>

          <div className="p-6 sm:p-10 lg:p-12">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border border-gold/40 bg-cream text-burgundy-700">
                <Flower2 size={23} />
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-burgundy-900">
                  The Mehendi House
                </p>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                  The art of celebration
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="eyebrow eyebrow-gold">
                {isRegister ? "Create an account" : "Welcome back"}
              </p>
              <h1 className="font-serif text-4xl font-semibold leading-tight text-burgundy-900 sm:text-5xl">
                {isRegister ? "Join The Mehendi House." : "Sign in to continue."}
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted">
                {isRegister
                  ? "Create a customer account to manage your bookings and details."
                  : "Access your bookings and customer account."}
              </p>
            </div>

            {!isRegister && (
              <div
                className="mt-7 grid grid-cols-2 rounded-xl border border-beige/80 bg-cream/70 p-1"
                role="group"
                aria-label="Choose account type"
              >
                {["customer", "admin"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={accountType === type}
                    onClick={() => {
                      setAccountType(type);
                      setError("");
                    }}
                    className={`rounded-lg px-3 py-2.5 text-xs font-bold transition-colors ${
                      accountType === type
                        ? "bg-burgundy-800 text-ivory shadow-sm"
                        : "text-muted hover:text-burgundy-800"
                    }`}
                  >
                    {type === "customer" ? "Customer" : "Admin login"}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleEmailAuth} className="mt-7 space-y-4">
              {isRegister && (
                <>
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                      <UserRound size={15} className="text-gold-dark" />
                      Full name
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      autoComplete="name"
                      maxLength={80}
                      required
                      className="w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/20"
                      placeholder="Enter your name"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                      <Phone size={15} className="text-gold-dark" />
                      Mobile number
                    </span>
                    <div className="flex items-center rounded-xl border border-beige bg-white px-4 transition focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20">
                      <span className="border-r border-beige py-3 pr-3 text-sm font-semibold text-burgundy-800">
                        +91
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(event) =>
                          setPhone(
                            event.target.value.replace(/\D/g, "").slice(0, 10),
                          )
                        }
                        autoComplete="tel-national"
                        inputMode="numeric"
                        maxLength={10}
                        required
                        className="min-w-0 flex-1 bg-transparent py-3 pl-3 text-sm text-ink outline-none placeholder:text-muted/70"
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </label>
                </>
              )}

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                  <Mail size={15} className="text-gold-dark" />
                  Email address
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  maxLength={254}
                  required
                  className="w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/20"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                  <LockKeyhole size={15} className="text-gold-dark" />
                  Password
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  minLength={isRegister ? 8 : undefined}
                  maxLength={72}
                  required
                  className="w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/20"
                  placeholder={
                    isRegister
                      ? "Create a password (8 characters minimum)"
                      : "Enter your password"
                  }
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary btn-lg w-full disabled:cursor-wait disabled:opacity-60"
              >
                {submitting
                  ? "Please wait..."
                  : isRegister
                    ? "Create customer account"
                    : accountType === "admin"
                      ? "Sign in to admin"
                      : "Sign in"}
                {!submitting && <ArrowRight size={17} />}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-muted">
              {isRegister ? "Already have an account?" : "New to The Mehendi House?"}{" "}
              <Link
                to={isRegister ? "/login" : "/register"}
                state={location.state}
                className="font-bold text-burgundy-700 underline decoration-gold/60 underline-offset-4 hover:text-gold-dark"
              >
                {isRegister ? "Sign in" : "Create an account"}
              </Link>
            </p>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-beige" />
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">
                Other options
              </span>
              <span className="h-px flex-1 bg-beige" />
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-beige bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream"
            >
              <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.64 5.93c4.46-4.12 7.14-10.18 7.14-17.58Z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.91-5.87l-7.64-5.93c-2.12 1.42-4.83 2.27-8.27 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 43.62 14.62 48 24 48Z"
                />
              </svg>
              Continue with Google
            </button>

            <button
              type="button"
              aria-expanded={phoneLoginOpen}
              onClick={() => {
                setPhoneLoginOpen((open) => !open);
                setError("");
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-transparent px-5 py-3 text-sm font-semibold text-burgundy-700 transition-colors hover:bg-cream"
            >
              <MessageCircle size={17} />
              {phoneLoginOpen
                ? "Hide phone sign-in"
                : "Continue with phone"}
            </button>

            {phoneLoginOpen && (
              <form
                onSubmit={handleSendOtp}
                className="mt-3 rounded-2xl border border-beige bg-cream/60 p-4"
              >
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-ink">
                    Mobile number
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) =>
                      setPhone(
                        event.target.value.replace(/\D/g, "").slice(0, 10),
                      )
                    }
                    autoComplete="tel-national"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    className="w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                    placeholder="10-digit mobile number"
                  />
                </label>
                {error && (
                  <p
                    role="alert"
                    className="mt-3 text-xs leading-5 text-red-700"
                  >
                    {error}
                  </p>
                )}
                <button type="submit" className="btn btn-outline mt-3 w-full">
                  Request WhatsApp OTP
                </button>
              </form>
            )}

            <p className="mt-6 text-center text-[10px] leading-5 text-muted">
              By continuing, you agree to The Mehendi House’s Terms of Service
              and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
