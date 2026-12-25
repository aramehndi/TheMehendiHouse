import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [accountType, setAccountType] = useState("customer");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");

  function handlePhoneChange(e) {
    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
  }

  function handleSendOtp(e) {
    e.preventDefault();
    setError("");

    if (phone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError(
      "WhatsApp OTP service is not connected yet. We'll activate it after backend setup.",
    );
  }

  function handleVerifyOtp(e) {
    e.preventDefault();
    setError("OTP verification is not connected yet.");
  }

  function handleGoogleLogin() {
    setError("Google authentication is not connected yet.");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#E9DED0] px-4 py-8">
      <div className="relative w-full max-w-md rounded-xl border border-[#E6D8C9] bg-[#FFFCF7] px-6 py-8 shadow-xl sm:px-9 sm:py-10">
        {/* Close button */}
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Close"
          className="absolute right-5 top-4 text-3xl font-light text-[#8B7769] transition hover:text-[#493126]"
        >
          ×
        </button>

        {/* Heading */}
        <div className="pr-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A17A5C]">
            Welcome to
          </p>

          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#493126]">
            MehendiHouse
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-[#8B7769]">
            Sign in to book beautiful mehendi designs for your special moments.
          </p>
        </div>

        {/* Customer / Admin tabs */}
        <div className="mt-8 flex border-b border-[#E6D8C9]">
          {["customer", "admin"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => {
                setAccountType(type);
                setOtpSent(false);
                setOtp("");
                setError("");
              }}
              className={`flex-1 border-b-[3px] px-4 py-3 text-sm font-semibold capitalize transition ${
                accountType === type
                  ? "border-[#87563F] text-[#75452F]"
                  : "border-transparent text-[#A18C7C] hover:text-[#493126]"
              }`}
            >
              {type === "customer" ? "Customer" : "Admin Login"}
            </button>
          ))}
        </div>

        {/* Phone OTP */}
        <form
          onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}
          className="mt-7"
        >
          <label className="mb-2 block text-sm font-medium text-[#5B4033]">
            {otpSent ? "Enter verification code" : "Mobile number"}
          </label>

          {!otpSent ? (
            <div className="flex items-center rounded-md border border-[#E6D8C9] bg-[#F5EEE5] px-4 transition focus-within:ring-2 focus-within:ring-[#B58A68]">
              <span className="border-r border-[#E0D0C0] py-3.5 pr-3 text-sm font-semibold text-[#493126]">
                +91
              </span>

              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="Enter 10-digit mobile number"
                maxLength={10}
                autoComplete="tel-national"
                required
                className="min-w-0 flex-1 bg-transparent py-3.5 pl-3 text-sm text-[#493126] outline-none placeholder:text-[#A18C7C]"
              />
            </div>
          ) : (
            <input
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              className="w-full rounded-md border border-[#E6D8C9] bg-[#F5EEE5] px-4 py-3.5 text-sm tracking-[0.3em] text-[#493126] outline-none focus:ring-2 focus:ring-[#B58A68]"
            />
          )}

          {error && (
            <p className="mt-3 rounded-md border border-[#E6D8C9] bg-[#F5EEE5] px-3 py-2 text-xs leading-relaxed text-[#87563F]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-5 w-full rounded-md bg-[#87563F] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6F422F]"
          >
            {otpSent ? "Verify OTP" : "Continue with phone"}
          </button>
        </form>

        {otpSent && (
          <button
            type="button"
            onClick={() => {
              setOtpSent(false);
              setOtp("");
              setError("");
            }}
            className="mt-3 w-full text-center text-xs font-medium text-[#75452F] underline"
          >
            Change mobile number
          </button>
        )}

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#E6D8C9]" />
          <span className="text-xs uppercase tracking-wider text-[#A18C7C]">
            Or
          </span>
          <div className="h-px flex-1 bg-[#E6D8C9]" />
        </div>

        {/* Google login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-md border border-[#E6D8C9] bg-white px-5 py-3.5 text-sm font-semibold text-[#493126] transition hover:bg-[#F5EEE5]"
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

        {/* Footer */}
        <p className="mt-7 text-center text-xs leading-relaxed text-[#A18C7C]">
          By continuing, you agree to MehendiHouse's Terms of Service and
          Privacy Policy.
        </p>
      </div>
    </div>
  );
}
