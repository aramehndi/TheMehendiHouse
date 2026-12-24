import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode = "login" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, logout } = useAuth();

  const [accountType, setAccountType] = useState("customer");
  const [isRegister, setIsRegister] = useState(mode === "register");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function changeAccountType(type) {
    setAccountType(type);
    setIsRegister(false);
    setError("");
  }

  function updateField(e) {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (accountType === "admin" && isRegister) {
        setIsRegister(false);
        return;
      }

      const data = isRegister
        ? await register(form)
        : await login({
            email: form.email,
            password: form.password,
          });

      if (accountType === "admin" && data.user?.role !== "admin") {
        logout();
        setError("This account does not have administrator access.");
        return;
      }

      if (data.user?.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate(location.state?.from?.pathname || "/dashboard", {
          replace: true,
        });
      }
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black/50 px-3 py-6">
      <div className="relative w-full max-w-xl rounded-sm bg-white px-6 py-8 shadow-xl sm:px-10 sm:py-10">
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Close"
          className="absolute right-5 top-4 text-3xl font-light text-gray-500 hover:text-black"
        >
          ×
        </button>

        <h1 className="pr-8 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          {isRegister ? "Create account" : "Sign in"}
        </h1>

        <p className="mt-2 text-base text-gray-500 sm:text-lg">
          {isRegister
            ? "Create your MehandiHouse account."
            : "Book beautiful mehndi designs in minutes."}
        </p>

        {/* Customer / Admin tabs */}
        <div className="mt-8 flex border-b border-gray-200">
          {["customer", "admin"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => changeAccountType(type)}
              className={`border-b-[3px] px-5 py-3 text-base font-semibold capitalize transition ${
                accountType === type
                  ? "border-slate-950 text-slate-950"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          {isRegister && accountType === "customer" && (
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Full name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Your full name"
                required
                maxLength={80}
                autoComplete="name"
                className="w-full bg-gray-100 px-4 py-3.5 text-base outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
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
              className="w-full bg-gray-100 px-4 py-3.5 text-base outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {isRegister && accountType === "customer" && (
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Mobile number
              </label>
              <div className="flex items-center bg-gray-100 px-4">
                <span className="border-r border-gray-300 py-3.5 pr-3 font-medium">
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
                  className="min-w-0 flex-1 bg-transparent py-3.5 pl-3 outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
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
              className="w-full bg-gray-100 px-4 py-3.5 text-base outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-400 px-5 py-4 text-lg font-semibold text-slate-950 transition hover:bg-yellow-500 disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : isRegister
                ? "Create account"
                : accountType === "admin"
                  ? "Admin sign in"
                  : "Sign in"}
          </button>
        </form>

        {accountType === "customer" && (
          <p className="mt-6 text-center text-sm text-gray-500">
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
        )}

        <p className="mt-7 text-center text-xs text-gray-400">
          By continuing, you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
