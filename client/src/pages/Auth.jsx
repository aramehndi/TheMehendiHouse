import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode = "login" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useAuth();

  const [isRegister, setIsRegister] = useState(mode === "register");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = isRegister
        ? await register(form)
        : await login({
            email: form.email,
            password: form.password,
          });

      if (data.user?.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate(location.state?.from?.pathname || "/dashboard", {
          replace: true,
        });
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black/60 px-3 py-4 sm:px-6 sm:py-8">
      <div className="relative mx-auto min-h-[90vh] w-full max-w-5xl bg-white px-6 py-12 sm:px-10 md:px-16 md:py-14">
        {/* Close button */}
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Close sign in"
          className="absolute right-6 top-6 text-4xl font-light leading-none text-stone-500 transition hover:text-black md:right-10 md:top-10"
        >
          ×
        </button>

        {/* Heading */}
        <div className="pr-10">
          <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl md:text-7xl">
            {isRegister ? "Create account" : "Sign in"}
          </h1>

          <p className="mt-5 text-xl font-light leading-relaxed text-gray-500 sm:text-2xl md:text-3xl">
            {isRegister
              ? "Create your account and book your special moments."
              : "Book beautiful mehndi designs in minutes."}
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex gap-12 border-b-2 border-gray-200">
          <button
            type="button"
            onClick={() => {
              setIsRegister(false);
              setError("");
            }}
            className={`border-b-4 px-1 pb-5 text-xl font-semibold transition sm:text-2xl ${
              !isRegister
                ? "border-slate-950 text-slate-950"
                : "border-transparent text-gray-400"
            }`}
          >
            Sign in
          </button>

          <button
            type="button"
            onClick={() => {
              setIsRegister(true);
              setError("");
            }}
            className={`border-b-4 px-1 pb-5 text-xl font-semibold transition sm:text-2xl ${
              isRegister
                ? "border-slate-950 text-slate-950"
                : "border-transparent text-gray-400"
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-10">
          {isRegister && (
            <>
              <label className="mb-3 block text-xl font-medium text-gray-700">
                Full name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Enter your full name"
                required
                maxLength={80}
                autoComplete="name"
                className="mb-7 w-full bg-gray-100 px-6 py-6 text-lg outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-amber-400"
              />
            </>
          )}

          <label className="mb-3 block text-xl font-medium text-gray-700">
            Email address
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField}
            placeholder="Enter your email address"
            required
            autoComplete="email"
            className="mb-7 w-full bg-gray-100 px-6 py-6 text-lg outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-amber-400"
          />

          {isRegister && (
            <>
              <label className="mb-3 block text-xl font-medium text-gray-700">
                Mobile number
              </label>
              <div className="mb-7 flex items-center bg-gray-100 px-6">
                <span className="border-r border-gray-300 py-6 pr-5 text-xl font-medium text-slate-800">
                  +91
                </span>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  autoComplete="tel-national"
                  className="min-w-0 flex-1 bg-transparent py-6 pl-5 text-lg outline-none placeholder:text-gray-400"
                />
              </div>
            </>
          )}

          <label className="mb-3 block text-xl font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={updateField}
            placeholder="Enter your password"
            required
            minLength={8}
            autoComplete={isRegister ? "new-password" : "current-password"}
            className="mb-7 w-full bg-gray-100 px-6 py-6 text-lg outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-amber-400"
          />

          {error && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-400 px-6 py-6 text-xl font-semibold text-slate-950 transition hover:bg-yellow-500 disabled:cursor-not-allowed disabled:opacity-60 sm:text-2xl"
          >
            {loading
              ? "Please wait..."
              : isRegister
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-9 text-center">
          <p className="text-lg font-light text-gray-500 sm:text-xl">
            {isRegister ? "Already have an account?" : "New to MehandiHouse?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
              className="font-semibold text-slate-900 underline underline-offset-4"
            >
              {isRegister ? "Sign in" : "Create an account"}
            </button>
          </p>
        </div>

        <p className="mt-10 text-center text-sm text-gray-400">
          By continuing, you agree to MehandiHouse's terms and privacy policy.
        </p>
      </div>
    </div>
  );
}
