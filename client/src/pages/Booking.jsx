import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

import { getService, services } from "../data/services";
import { packages } from "../data/packages";
import { apiRequest } from "../lib/api";
import GalleryCredit from "../components/gallery/GalleryCredit";

const steps = ["Service", "Package", "Schedule", "Event details", "Review"];

const timeSlots = ["09:00 AM", "11:00 AM", "01:00 PM", "03:00 PM", "05:00 PM"];

const eventTypes = [
  "Wedding",
  "Engagement",
  "Baby shower",
  "Festival",
  "Birthday / party",
  "Other",
];

function getTomorrowDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(date) {
  if (!date) return "Not selected";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  maxLength,
  min,
  max,
  inputMode,
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        min={min}
        max={max}
        inputMode={inputMode}
        className="w-full rounded-xl border border-beige/80 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted focus:border-gold focus:ring-2 focus:ring-gold/20"
      />
    </label>
  );
}

export default function Booking() {
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const [form, setForm] = useState({
    serviceId: getService(searchParams.get("service"))?.id || "",
    packageId: searchParams.get("package") || "classic",
    date: "",
    time: "",
    eventType: "Wedding",
    people: "1",
    customerName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pin: "",
    notes: "",
    paymentPreference: "advance",
  });

  const [errors, setErrors] = useState({});

  const selectedService = useMemo(
    () => getService(form.serviceId),
    [form.serviceId],
  );

  const selectedPackage = useMemo(
    () => packages.find((item) => item.id === form.packageId),
    [form.packageId],
  );

  const guestCount = Math.max(1, Number(form.people) || 1);

  const basePrice =
    selectedService && selectedPackage
      ? selectedPackage.startingPrice
      : 0;

  const extrasPrice = Math.max(0, guestCount - 1) * 250;

  const travelCharge = form.city.trim().toLowerCase() === "patna" ? 0 : 300;

  const estimatedTotal = basePrice + extrasPrice + travelCharge;
  const estimatedAdvance = Math.ceil(estimatedTotal * 0.3);

  useEffect(() => {
    if (searchParams.get("service") && !selectedService) {
      setForm((previous) => ({
        ...previous,
        serviceId: "",
      }));
    }

    if (
      searchParams.get("package") &&
      !packages.some((item) => item.id === searchParams.get("package"))
    ) {
      setForm((previous) => ({
        ...previous,
        packageId: "classic",
      }));
    }
  }, [searchParams, selectedService]);

  function updateField(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitError("");
  }

  function validateStep() {
    const nextErrors = {};

    if (step === 0 && !form.serviceId) {
      nextErrors.serviceId = "Please select a mehendi service.";
    }

    if (step === 1 && !selectedPackage) {
      nextErrors.packageId = "Please select a package.";
    }

    if (step === 2) {
      if (!form.date) {
        nextErrors.date = "Please select your event date.";
      } else if (form.date < getTomorrowDate()) {
        nextErrors.date = "Please select a date from tomorrow onwards.";
      }

      if (!form.time) {
        nextErrors.time = "Please select a time slot.";
      }

      if (!form.eventType) {
        nextErrors.eventType = "Please select your event type.";
      }

      if (
        !Number.isInteger(Number(form.people)) ||
        Number(form.people) < 1 ||
        Number(form.people) > 100
      ) {
        nextErrors.people = "Enter a guest count between 1 and 100.";
      }
    }

    if (step === 3) {
      if (!form.customerName.trim()) {
        nextErrors.customerName = "Please enter your name.";
      }

      if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
        nextErrors.phone = "Enter a valid 10-digit mobile number.";
      }

      if (
        form.email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
      ) {
        nextErrors.email = "Enter a valid email address.";
      }

      if (!form.address.trim()) {
        nextErrors.address = "Please enter your event address.";
      }

      if (!form.city.trim()) {
        nextErrors.city = "Please enter your city.";
      }

      if (!/^\d{6}$/.test(form.pin.trim())) {
        nextErrors.pin = "Enter a valid 6-digit pincode.";
      }

      if (form.notes.length > 2000) {
        nextErrors.notes = "Instructions must be under 2000 characters.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function nextStep() {
    if (!validateStep()) return;

    setStep((previous) => Math.min(previous + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function previousStep() {
    setStep((previous) => Math.max(previous - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submitBooking() {
    if (submitting) return;

    setSubmitError("");

    const payload = {
      serviceId: form.serviceId,
      packageId: form.packageId,
      date: form.date,
      time: form.time,
      eventType: form.eventType,
      people: Number(form.people),
      customerName: form.customerName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      pin: form.pin.trim(),
      notes: form.notes.trim(),
      paymentPreference: form.paymentPreference,
    };

    try {
      setSubmitting(true);

      const response = await apiRequest("/api/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (!response?.success || !response?.booking) {
        throw new Error(
          response?.message ||
            "Unable to submit your booking. Please try again.",
        );
      }

      setConfirmation(response.booking);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSubmitError(
        error.message || "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="min-h-screen bg-ivory px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-beige/80 bg-white p-7 text-center shadow-[0_24px_70px_rgba(57,16,25,0.12)] sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={42} />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">
            Booking request received
          </p>

          <h1 className="mt-3 font-serif text-3xl text-burgundy-900 sm:text-4xl">
            Thank you for choosing The Mehendi House!
          </h1>

          <p className="mt-4 text-sm leading-7 text-muted">
            Your booking request has been saved successfully. Our team will
            contact you to discuss and confirm your appointment.
          </p>

          <div className="mt-8 rounded-2xl bg-cream p-6 text-left">
            <div className="flex items-center justify-between gap-3 border-b border-beige/80 pb-4">
              <span className="text-sm text-muted">Booking reference</span>
              <span className="font-semibold text-ink">
                {confirmation.reference}
              </span>
            </div>

            <div className="space-y-4 pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-muted">Service</span>
                <span className="text-right font-medium text-ink">
                  {confirmation.service}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted">Package</span>
                <span className="font-medium text-ink">
                  {confirmation.package}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted">Date</span>
                <span className="font-medium text-ink">
                  {formatDate(confirmation.date)}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted">Time</span>
                <span className="font-medium text-ink">
                  {confirmation.time}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted">Total estimate</span>
                <span className="font-semibold text-ink">
                  {formatPrice(confirmation.total)}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted">Advance amount</span>
                <span className="font-semibold text-brand-700">
                  {formatPrice(confirmation.advance)}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted">Booking status</span>
                <span className="font-semibold capitalize text-amber-600">
                  {confirmation.status}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs leading-6 text-muted">
            No payment has been collected through this booking request. Your
            booking is pending confirmation.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/dashboard/bookings"
              className="btn btn-primary"
            >
              View my bookings
            </Link>

            <Link
              to="/"
              className="btn btn-outline"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory pb-20">
      <section className="section-burgundy px-4 py-14 text-center sm:py-20">
        <p className="eyebrow eyebrow-gold">
          Your special occasion starts here
        </p>

        <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
          Book Your Mehendi Experience
        </h1>

        <p className="section-copy mx-auto mt-4 max-w-xl">
          Tell us about your celebration. We’ll help you create a beautiful
          mehendi experience to remember.
        </p>
      </section>

      <section className="container-wide pt-10">
        <div className="mb-10 flex items-center justify-between gap-3">
          {steps.map((item, index) => (
            <div
              key={item}
              className="flex min-w-0 flex-1 flex-col items-center gap-2"
            >
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                  index < step
                    ? "bg-burgundy-700 text-ivory"
                    : index === step
                      ? "bg-burgundy-900 text-ivory"
                      : "bg-beige text-muted"
                }`}
              >
                {index < step ? <Check size={17} /> : index + 1}
              </div>

              <span
                className={`hidden text-center text-xs sm:block ${
                  index === step
                    ? "font-semibold text-burgundy-900"
                    : "text-muted"
                }`}
              >
                {item}
              </span>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="rounded-3xl border border-beige/80 bg-white p-5 shadow-[0_12px_36px_rgba(57,16,25,0.06)] sm:p-8">
            {step === 0 && (
              <div>
                <div className="mb-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                    Step 01
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-ink">
                    Choose your mehendi service
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Select the design experience you would like to book.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {services.map((service) => (
                    <div key={service.id}>
                      <button
                        type="button"
                        aria-pressed={form.serviceId === service.id}
                        onClick={() => updateField("serviceId", service.id)}
                        className={`block w-full overflow-hidden rounded-2xl border text-left transition ${
                          form.serviceId === service.id
                            ? "border-brand-700 bg-[#faf5f0] ring-2 ring-brand-100"
                            : "border-[#eee4da] hover:border-brand-300"
                        }`}
                      >
                        <div className="relative h-44 overflow-hidden bg-[#f3ece5]">
                          <img
                            src={service.image}
                            alt={service.imageCredit.alt}
                            width={service.imageCredit.width}
                            height={service.imageCredit.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition duration-500 hover:scale-105"
                          />

                          {form.serviceId === service.id && (
                            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 text-white">
                              <Check size={17} />
                            </span>
                          )}
                        </div>

                        <div className="p-4">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-600">
                            {service.category}
                          </p>

                          <h3 className="mt-1 font-serif text-xl text-ink">
                            {service.title}
                          </h3>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <span className="text-xs text-muted">
                              {service.duration}
                            </span>
                            <span className="text-sm font-semibold text-ink">
                              From {formatPrice(service.price)}
                            </span>
                          </div>
                        </div>
                      </button>
                      <GalleryCredit
                        item={service.imageCredit}
                        className="mt-2 px-1"
                      />
                    </div>
                  ))}
                </div>

                {errors.serviceId && (
                  <p className="mt-4 text-sm text-red-600">
                    {errors.serviceId}
                  </p>
                )}
              </div>
            )}

            {step === 1 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                  Step 02
                </p>

                <h2 className="mt-2 font-serif text-3xl text-ink">
                  Select your package
                </h2>

                <p className="mt-2 text-sm text-muted">
                  Choose the level of detailing that suits your celebration.
                </p>
                {selectedService && (
                  <p className="mt-2 text-xs font-medium text-burgundy-700">
                    Package estimates are based on {selectedService.title}.
                  </p>
                )}

                <div className="mt-8 space-y-4">
                  {packages.map((item) => {
                    const price = selectedService
                      ? item.startingPrice
                      : 0;

                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => updateField("packageId", item.id)}
                        aria-pressed={form.packageId === item.id}
                        className={`relative w-full rounded-2xl border p-5 text-left transition ${
                          form.packageId === item.id
                            ? "border-burgundy-700 bg-cream shadow-[0_12px_32px_rgba(57,16,25,0.1)] ring-1 ring-gold/45"
                            : "border-beige/80 bg-white hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-sm"
                        }`}
                      >
                        {item.popular && (
                          <span className="absolute right-4 top-4 rounded-full bg-burgundy-800 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-ivory">
                            Popular
                          </span>
                        )}

                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-serif text-2xl font-bold text-burgundy-900">
                              {item.name}
                            </h3>
                            <p className="mt-2 max-w-md text-sm font-medium leading-6 text-muted">
                              {item.description}
                            </p>
                            <p className="mt-3 text-xs font-semibold text-muted">
                              Time: {item.time} · Team: {item.team} · Booking: {item.bookingAdvance}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="font-serif text-xl font-bold text-burgundy-800">
                              {formatPrice(price)}
                            </p>
                            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted">
                              Package estimate
                            </p>
                            {form.packageId === item.id && (
                              <span className="mt-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-burgundy-800 text-ivory">
                                <Check size={15} />
                              </span>
                            )}
                          </div>
                        </div>

                        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                          {item.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-2 text-xs text-muted"
                            >
                              <Check size={14} className="text-gold-dark" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                  Step 03
                </p>

                <h2 className="mt-2 font-serif text-3xl text-ink">
                  Plan your event
                </h2>

                <p className="mt-2 text-sm text-muted">
                  Choose your preferred date, time and event type.
                </p>

                <div className="mt-8 space-y-7">
                  <div>
                    <label
                      htmlFor="event-date"
                      className="mb-2 flex items-center gap-2 text-sm font-medium text-ink"
                    >
                      <CalendarDays size={17} />
                      <span>Event date</span>
                    </label>

                    <input
                      id="event-date"
                      type="date"
                      min={getTomorrowDate()}
                      value={form.date}
                      required
                      onChange={(event) =>
                        updateField("date", event.target.value)
                      }
                      className="w-full rounded-xl border border-[#e8dfd5] bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
                    />

                    {errors.date && (
                      <p className="mt-2 text-xs text-red-600">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label className="mb-3 flex items-center gap-2 text-sm font-medium text-ink">
                      <Clock3 size={17} />
                      Preferred time
                    </label>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {timeSlots.map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          aria-pressed={form.time === slot}
                          onClick={() => updateField("time", slot)}
                          className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                            form.time === slot
                              ? "border-brand-700 bg-brand-700 text-white"
                              : "border-[#e8dfd5] text-ink hover:border-brand-400"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>

                    {errors.time && (
                      <p className="mt-2 text-xs text-red-600">{errors.time}</p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-ink">
                        Event type
                      </span>

                      <select
                        value={form.eventType}
                        onChange={(event) =>
                          updateField("eventType", event.target.value)
                        }
                        className="w-full rounded-xl border border-[#e8dfd5] bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
                      >
                        {eventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div>
                      <InputField
                        label="Number of people"
                        type="number"
                        min="1"
                        max="100"
                        inputMode="numeric"
                        value={form.people}
                        onChange={(event) =>
                          updateField("people", event.target.value)
                        }
                        required
                      />

                      {errors.people && (
                        <p className="mt-2 text-xs text-red-600">
                          {errors.people}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                  Step 04
                </p>

                <h2 className="mt-2 font-serif text-3xl text-ink">
                  Event and contact details
                </h2>

                <p className="mt-2 text-sm text-muted">
                  Tell us where your event will take place and how to reach you.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="flex items-center gap-2 border-b border-[#eee4da] pb-3">
                    <User size={17} className="text-brand-700" />
                    <h3 className="font-serif text-xl text-ink">
                      Your information
                    </h3>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <InputField
                        label="Full name"
                        value={form.customerName}
                        onChange={(event) =>
                          updateField("customerName", event.target.value)
                        }
                        placeholder="Enter your name"
                        required
                        maxLength={100}
                      />
                      {errors.customerName && (
                        <p className="mt-2 text-xs text-red-600">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <InputField
                        label="Mobile number"
                        type="tel"
                        inputMode="numeric"
                        value={form.phone}
                        onChange={(event) =>
                          updateField(
                            "phone",
                            event.target.value.replace(/\D/g, "").slice(0, 10),
                          )
                        }
                        placeholder="10-digit mobile number"
                        required
                        maxLength={10}
                      />
                      {errors.phone && (
                        <p className="mt-2 text-xs text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <InputField
                        label="Email address (optional)"
                        type="email"
                        value={form.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        placeholder="you@example.com"
                        maxLength={254}
                      />
                      {errors.email && (
                        <p className="mt-2 text-xs text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-b border-[#eee4da] pb-3 pt-2">
                    <MapPin size={17} className="text-brand-700" />
                    <h3 className="font-serif text-xl text-ink">
                      Event location
                    </h3>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="event-address"
                        className="mb-2 block text-sm font-medium text-ink"
                      >
                        Complete address
                      </label>
                      <textarea
                        id="event-address"
                        rows={3}
                        maxLength={500}
                        value={form.address}
                        onChange={(event) =>
                          updateField("address", event.target.value)
                        }
                        placeholder="House number, street, area and landmark"
                        className="w-full rounded-xl border border-[#e8dfd5] bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
                      />
                      {errors.address && (
                        <p className="mt-2 text-xs text-red-600">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <InputField
                          label="City"
                          value={form.city}
                          onChange={(event) =>
                            updateField("city", event.target.value)
                          }
                          placeholder="e.g. Patna"
                          required
                          maxLength={100}
                        />
                        {errors.city && (
                          <p className="mt-2 text-xs text-red-600">
                            {errors.city}
                          </p>
                        )}
                      </div>

                      <div>
                        <InputField
                          label="Pincode"
                          value={form.pin}
                          onChange={(event) =>
                            updateField(
                              "pin",
                              event.target.value.replace(/\D/g, "").slice(0, 6),
                            )
                          }
                          placeholder="6-digit pincode"
                          required
                          maxLength={6}
                        />
                        {errors.pin && (
                          <p className="mt-2 text-xs text-red-600">
                            {errors.pin}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="special-instructions"
                      className="mb-2 block text-sm font-medium text-ink"
                    >
                      Special instructions (optional)
                    </label>

                    <textarea
                      id="special-instructions"
                      rows={4}
                      maxLength={2000}
                      value={form.notes}
                      onChange={(event) =>
                        updateField("notes", event.target.value)
                      }
                      placeholder="Tell us about your design preferences or any special requirements..."
                      className="w-full rounded-xl border border-[#e8dfd5] bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
                    />

                    <p className="mt-1 text-right text-xs text-muted">
                      {form.notes.length}/2000
                    </p>

                    {errors.notes && (
                      <p className="mt-2 text-xs text-red-600">
                        {errors.notes}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                  Step 05
                </p>

                <h2 className="mt-2 font-serif text-3xl text-ink">
                  Review your booking
                </h2>

                <p className="mt-2 text-sm text-muted">
                  Please check your details before submitting your request.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="rounded-2xl bg-[#faf7f3] p-5">
                    <h3 className="font-serif text-xl text-ink">
                      Service details
                    </h3>

                    <div className="mt-4 space-y-3 text-sm">
                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Service</span>
                        <span className="text-right font-medium text-ink">
                          {selectedService?.title}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Package</span>
                        <span className="font-medium text-ink">
                          {selectedPackage?.name}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Event</span>
                        <span className="font-medium text-ink">
                          {form.eventType}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-muted">People</span>
                        <span className="font-medium text-ink">
                          {form.people}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Date</span>
                        <span className="text-right font-medium text-ink">
                          {formatDate(form.date)}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Time</span>
                        <span className="font-medium text-ink">
                          {form.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#faf7f3] p-5">
                    <h3 className="font-serif text-xl text-ink">
                      Contact and location
                    </h3>

                    <div className="mt-4 space-y-3 text-sm">
                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Name</span>
                        <span className="text-right font-medium text-ink">
                          {form.customerName}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Phone</span>
                        <span className="font-medium text-ink">
                          {form.phone}
                        </span>
                      </div>

                      {form.email && (
                        <div className="flex justify-between gap-3">
                          <span className="text-muted">Email</span>
                          <span className="max-w-[65%] break-all text-right font-medium text-ink">
                            {form.email}
                          </span>
                        </div>
                      )}

                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Address</span>
                        <span className="max-w-[65%] text-right font-medium text-ink">
                          {form.address}, {form.city} - {form.pin}
                        </span>
                      </div>

                      {form.notes && (
                        <div className="border-t border-[#e9dfd5] pt-3">
                          <p className="text-muted">Special instructions</p>
                          <p className="mt-1 text-ink">{form.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-3 font-serif text-xl text-ink">
                      Payment preference
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        aria-pressed={form.paymentPreference === "advance"}
                        onClick={() =>
                          updateField("paymentPreference", "advance")
                        }
                        className={`rounded-xl border p-4 text-left ${
                          form.paymentPreference === "advance"
                            ? "border-brand-700 bg-[#faf5f0]"
                            : "border-[#eee4da]"
                        }`}
                      >
                        <p className="font-semibold text-ink">
                          Pay 30% advance
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          {formatPrice(estimatedAdvance)} advance estimate
                        </p>
                      </button>

                      <button
                        type="button"
                        aria-pressed={form.paymentPreference === "full"}
                        onClick={() => updateField("paymentPreference", "full")}
                        className={`rounded-xl border p-4 text-left ${
                          form.paymentPreference === "full"
                            ? "border-brand-700 bg-[#faf5f0]"
                            : "border-[#eee4da]"
                        }`}
                      >
                        <p className="font-semibold text-ink">
                          Pay full amount
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          {formatPrice(estimatedTotal)} total estimate
                        </p>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-brand-200 bg-[#faf5f0] p-5">
                    <div className="flex items-center gap-2 text-brand-800">
                      <ShieldCheck size={18} />
                      <span className="text-sm font-semibold">
                        Booking confirmation
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-muted">
                      Submitting this form saves your booking request. It does
                      not collect payment or automatically confirm your
                      appointment. Our team will contact you.
                    </p>
                  </div>

                  {submitError && (
                    <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                      {submitError}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="mt-10 flex items-center justify-between gap-3 border-t border-[#eee4da] pt-6">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={previousStep}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e8dfd5] px-5 py-3 text-sm font-semibold text-ink transition hover:bg-[#faf7f3] disabled:opacity-50"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
              ) : (
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink"
                >
                  <ArrowLeft size={16} />
                  Browse services
                </Link>
              )}

              {step < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  Continue
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submitBooking}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Confirm booking request"}
                  {!submitting && <Check size={17} />}
                </button>
              )}
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-[#eee4da] bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-brand-700" />
              <h3 className="font-serif text-xl text-ink">Booking summary</h3>
            </div>

            {selectedService ? (
              <>
                <div className="mt-5 overflow-hidden rounded-2xl">
                  <img
                    src={selectedService.image}
                    alt={selectedService.imageCredit.alt}
                    width={selectedService.imageCredit.width}
                    height={selectedService.imageCredit.height}
                    loading="lazy"
                    decoding="async"
                    className="h-40 w-full object-cover"
                  />
                </div>
                <GalleryCredit
                  item={selectedService.imageCredit}
                  className="mt-2"
                />

                <h4 className="mt-4 font-serif text-xl text-ink">
                  {selectedService.title}
                </h4>

                <p className="mt-1 text-xs text-muted">
                  {selectedService.duration}
                </p>

                <div className="mt-5 space-y-3 border-t border-[#eee4da] pt-5 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-muted">Package</span>
                    <span className="font-medium text-ink">
                      {selectedPackage?.name || "Not selected"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted">Service estimate</span>
                    <span className="font-medium text-ink">
                      {formatPrice(basePrice)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted">Additional people</span>
                    <span className="font-medium text-ink">
                      {formatPrice(extrasPrice)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted">Travel estimate</span>
                    <span className="font-medium text-ink">
                      {formatPrice(travelCharge)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 border-t border-[#eee4da] pt-4">
                    <span className="font-semibold text-ink">
                      Estimated total
                    </span>
                    <span className="text-lg font-semibold text-brand-700">
                      {formatPrice(estimatedTotal)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted">30% advance</span>
                    <span className="font-medium text-ink">
                      {formatPrice(estimatedAdvance)}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-5 rounded-2xl bg-[#faf7f3] p-5 text-center">
                <Sparkles size={25} className="mx-auto text-brand-700" />
                <p className="mt-3 text-sm font-medium text-ink">
                  Your selection will appear here.
                </p>
                <p className="mt-1 text-xs text-muted">
                  Start by choosing a mehendi service.
                </p>
              </div>
            )}

            <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#faf7f3] p-4">
              <Phone size={17} className="mt-0.5 shrink-0 text-brand-700" />
              <div>
                <p className="text-xs font-semibold text-ink">
                  Need help with your booking?
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Our team will contact you after receiving your booking
                  request.
                </p>
              </div>
            </div>

            <p className="mt-4 text-center text-[11px] leading-5 text-muted">
              Prices are estimates. Final charges may be discussed with our team
              before confirmation.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
