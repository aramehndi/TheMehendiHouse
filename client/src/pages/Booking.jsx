import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { services } from "../data/services";
import { artists } from "../data/artists";
import { apiRequest } from "../lib/api";

const packages = [
  {
    id: "classic",
    name: "Classic",
    factor: 1,
    desc: "Elegant essentials for a simple look.",
  },
  {
    id: "signature",
    name: "Signature",
    factor: 1.65,
    desc: "More detail and coverage for your occasion.",
    popular: true,
  },
  {
    id: "royal",
    name: "Royal",
    factor: 2.3,
    desc: "Intricate, premium detailing.",
  },
];

const slots = ["09:00 AM", "11:00 AM", "01:00 PM", "03:00 PM", "05:00 PM"];
const labels = ["Service", "Package", "Schedule", "Location", "Review"];

const money = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const dateValue = (d) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

const prettyDate = (v) =>
  v
    ? new Date(`${v}T12:00:00`).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Not selected";

export default function Booking() {
  const [params] = useSearchParams();

  const [step, setStep] = useState(0);

  const [serviceId, setServiceId] = useState(
    services.find((s) => s.id === params.get("service"))?.id || "",
  );

  const [packageId, setPackageId] = useState(
    packages.find((p) => p.id === params.get("package"))?.id || "signature",
  );

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [eventType, setEventType] = useState("Wedding");
  const [people, setPeople] = useState(1);
  const [artistId, setArtistId] = useState(params.get("artist") || "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Patna");
  const [pin, setPin] = useState("");
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [payment, setPayment] = useState("advance");
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  // New state for backend submission
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const service = services.find((s) => s.id === serviceId);
  const pack = packages.find((p) => p.id === packageId) || packages[1];
  const artist = artists.find((a) => a.id === artistId);

  // These values are estimates for display.
  // The backend independently calculates the saved booking price.
  const base = service?.price || 0;
  const packagePrice = base * pack.factor;
  const extras = Math.max(0, people - 1) * 250;
  const travel = city.trim().toLowerCase() === "patna" ? 0 : 300;
  const total = packagePrice + extras + travel;
  const advance = Math.ceil(total * 0.3);

  const minDate = dateValue(new Date(Date.now() + 86400000));

  function validate() {
    const e = {};

    if (step === 0 && !serviceId) {
      e.service = "Choose a service to continue.";
    }

    if (step === 1 && !packageId) {
      e.package = "Choose a package to continue.";
    }

    if (step === 2) {
      if (!date) {
        e.date = "Choose your event date.";
      } else if (date < minDate) {
        e.date = "Choose a date from tomorrow onwards.";
      }

      if (!time) {
        e.time = "Choose a preferred time.";
      }
    }

    if (step === 3) {
      if (!artistId) {
        e.artist = "Choose your preferred artist.";
      }

      if (!address.trim()) {
        e.address = "Enter the event address.";
      }

      if (!city.trim()) {
        e.city = "Enter your city.";
      }

      if (!/^\d{6}$/.test(pin)) {
        e.pin = "Enter a valid 6-digit pincode.";
      }
    }

    if (step === 4) {
      if (!name.trim()) {
        e.name = "Enter your name.";
      }

      if (!/^[6-9]\d{9}$/.test(phone)) {
        e.phone = "Enter a valid 10-digit Indian mobile number.";
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        e.email = "Enter a valid email.";
      }
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (!validate()) return;

    setSubmitError("");
    setStep((s) => Math.min(4, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    setErrors({});
    setSubmitError("");
    setStep((s) => Math.max(0, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Save the booking in MongoDB through the backend API.
  async function submit() {
    if (submitting || !validate()) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await apiRequest("/bookings", {
        method: "POST",
        body: JSON.stringify({
          serviceId,
          packageId,
          artistId,
          date,
          time,
          eventType,
          people,
          customerName: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          address: address.trim(),
          city: city.trim(),
          pin,
          notes: notes.trim(),
          paymentPreference: payment,
        }),
      });

      if (!response?.booking) {
        throw new Error(
          response?.message || "The server did not return the saved booking.",
        );
      }

      const savedBooking = response.booking;

      const confirmationData = {
        reference: savedBooking.reference,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        service: savedBooking.service,
        package: savedBooking.package,
        artist: savedBooking.artist,
        date: savedBooking.date,
        time: savedBooking.time,
        eventType,
        people,
        address: address.trim(),
        city: city.trim(),
        pin,
        notes: notes.trim(),
        total: savedBooking.total,
        advance: savedBooking.advance,
        paymentPreference: savedBooking.paymentPreference,
        status: savedBooking.status,
        createdAt: savedBooking.createdAt,
      };

      // This is only a browser copy of the server-saved booking.
      sessionStorage.setItem(
        "mehandihouse_booking_draft",
        JSON.stringify(confirmationData),
      );

      setConfirmation(confirmationData);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSubmitError(
        error.message || "Could not save your booking. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Booking confirmation screen
  if (confirmation) {
    return (
      <section className="min-h-[70vh] bg-sand px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-brand-100 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={42} />
          </div>

          <p className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-brand-600">
            Booking request submitted
          </p>

          <h1 className="mt-3 font-display text-4xl text-ink">
            Thank you, {confirmation.name}!
          </h1>

          <p className="mt-4 leading-7 text-muted">
            Your booking request has been saved successfully. The request is
            pending confirmation by the MehandiHouse team. No payment has been
            taken.
          </p>

          <div className="mt-7 space-y-3 rounded-2xl bg-brand-50 p-5 text-left">
            <Row label="Reference" value={confirmation.reference} />

            <Row
              label="Service"
              value={`${confirmation.service} · ${confirmation.package}`}
            />

            <Row label="Artist" value={confirmation.artist} />

            <Row
              label="Date & time"
              value={`${prettyDate(confirmation.date)} · ${confirmation.time}`}
            />

            <Row
              label="Booking status"
              value={confirmation.status || "pending"}
            />

            <div className="border-t border-brand-100 pt-3">
              <Row label="Estimated total" value={money(confirmation.total)} />

              <Row
                label="Payment preference"
                value={
                  confirmation.paymentPreference === "advance"
                    ? `30% advance (${money(confirmation.advance)})`
                    : "Full payment"
                }
              />
            </div>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/artists"
              className="rounded-full border border-brand-200 px-5 py-3 text-sm font-semibold text-ink"
            >
              Browse artists
            </Link>

            <Link
              to="/"
              className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
            >
              Back to home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand-700"
        >
          <ArrowLeft size={17} /> Back to home
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
          <main>
            <p className="text-sm font-bold uppercase tracking-[.2em] text-brand-600">
              Book your mehndi
            </p>

            <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
              Let’s make it special.
            </h1>

            <p className="mt-3 text-muted">
              Share a few details to prepare your booking request.
            </p>

            {/* Progress indicator */}
            <div className="my-7 rounded-3xl border border-brand-100 bg-white p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                {labels.map((label, i) => (
                  <div
                    key={label}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                        i < step
                          ? "bg-emerald-600 text-white"
                          : i === step
                            ? "bg-brand-600 text-white"
                            : "bg-brand-50 text-muted"
                      }`}
                    >
                      {i < step ? <Check size={16} /> : i + 1}
                    </div>

                    <span
                      className={`hidden text-xs font-semibold sm:block ${
                        i === step ? "text-brand-700" : "text-muted"
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-brand-50">
                <div
                  className="h-full rounded-full bg-brand-600 transition-all"
                  style={{ width: `${(step + 1) * 20}%` }}
                />
              </div>
            </div>

            <div className="rounded-[2rem] border border-brand-100 bg-white p-5 shadow-sm sm:p-8">
              {/* STEP 1: SERVICE */}
              {step === 0 && (
                <>
                  <Heading
                    n="1"
                    title="What kind of mehndi do you need?"
                    desc="Choose the service that fits your occasion."
                  />

                  {errors.service && <Error>{errors.service}</Error>}

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {services.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => {
                          setServiceId(s.id);
                          setErrors({});
                        }}
                        className={`overflow-hidden rounded-2xl border text-left ${
                          serviceId === s.id
                            ? "border-brand-600 ring-2 ring-brand-100"
                            : "border-brand-100 hover:border-brand-300"
                        }`}
                      >
                        <div className="relative h-36">
                          <img
                            src={s.image}
                            alt={s.title}
                            className="h-full w-full object-cover"
                          />

                          {serviceId === s.id && (
                            <span className="absolute right-3 top-3 rounded-full bg-brand-600 p-1.5 text-white">
                              <Check size={15} />
                            </span>
                          )}
                        </div>

                        <div className="p-4">
                          <div className="flex justify-between gap-3">
                            <h3 className="font-semibold text-ink">
                              {s.title}
                            </h3>

                            <span className="whitespace-nowrap text-sm font-bold text-brand-700">
                              From {money(s.price)}
                            </span>
                          </div>

                          <p className="mt-2 text-sm leading-6 text-muted">
                            {s.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* STEP 2: PACKAGE */}
              {step === 1 && (
                <>
                  <Heading
                    n="2"
                    title="Choose your package"
                    desc="Select a coverage and detail level for your occasion."
                  />

                  {errors.package && <Error>{errors.package}</Error>}

                  <div className="mt-7 space-y-4">
                    {packages.map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => {
                          setPackageId(p.id);
                          setErrors({});
                        }}
                        className={`relative flex w-full flex-col gap-4 rounded-2xl border p-5 text-left sm:flex-row sm:items-center sm:justify-between ${
                          packageId === p.id
                            ? "border-brand-600 bg-brand-50 ring-2 ring-brand-100"
                            : "border-brand-100 hover:border-brand-300"
                        }`}
                      >
                        {p.popular && (
                          <span className="absolute -top-3 left-5 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
                            Most popular
                          </span>
                        )}

                        <div>
                          <h3 className="font-semibold text-ink">{p.name}</h3>
                          <p className="mt-1 text-sm text-muted">{p.desc}</p>
                        </div>

                        <span className="text-xl font-bold text-ink">
                          {money(base * p.factor)}
                        </span>
                      </button>
                    ))}
                  </div>

                  <p className="mt-4 text-xs text-muted">
                    Prices are estimates. The backend calculates the price when
                    you submit your booking request.
                  </p>
                </>
              )}

              {/* STEP 3: SCHEDULE */}
              {step === 2 && (
                <>
                  <Heading
                    n="3"
                    title="When is your occasion?"
                    desc="Select an event type, date, time and guest count."
                  />

                  <label className="mt-6 block text-sm font-semibold text-ink">
                    Event type
                  </label>

                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-brand-100 px-4 py-3"
                  >
                    {[
                      "Wedding",
                      "Engagement",
                      "Baby shower",
                      "Festival",
                      "Birthday / party",
                      "Other",
                    ].map((x) => (
                      <option key={x} value={x}>
                        {x}
                      </option>
                    ))}
                  </select>

                  <label className="mt-5 block text-sm font-semibold text-ink">
                    Event date
                  </label>

                  <input
                    type="date"
                    min={minDate}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setErrors((x) => ({ ...x, date: "" }));
                    }}
                    className="mt-2 w-full rounded-2xl border border-brand-100 px-4 py-3"
                  />

                  {errors.date && <Error>{errors.date}</Error>}

                  <label className="mt-6 block text-sm font-semibold text-ink">
                    Preferred time
                  </label>

                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {slots.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => {
                          setTime(s);
                          setErrors((x) => ({ ...x, time: "" }));
                        }}
                        className={`rounded-xl border px-3 py-3 text-sm font-semibold ${
                          time === s
                            ? "border-brand-600 bg-brand-50 text-brand-700"
                            : "border-brand-100 hover:border-brand-300"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  {errors.time && <Error>{errors.time}</Error>}

                  <div className="mt-6 rounded-2xl bg-brand-50 p-4">
                    <p className="font-semibold text-ink">Number of people</p>

                    <p className="mt-1 text-sm text-muted">
                      First person included; additional people estimated at ₹250
                      each.
                    </p>

                    <div className="mt-3 flex items-center gap-4">
                      <button
                        type="button"
                        aria-label="Decrease number of people"
                        onClick={() => setPeople((x) => Math.max(1, x - 1))}
                        className="rounded-full border border-brand-200 bg-white p-2"
                      >
                        <Minus size={16} />
                      </button>

                      <b className="min-w-6 text-center text-ink">{people}</b>

                      <button
                        type="button"
                        aria-label="Increase number of people"
                        onClick={() => setPeople((x) => Math.min(100, x + 1))}
                        className="rounded-full border border-brand-200 bg-white p-2"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* STEP 4: LOCATION AND ARTIST */}
              {step === 3 && (
                <>
                  <Heading
                    n="4"
                    title="Where should the artist come?"
                    desc="Choose an artist and enter your event location."
                  />

                  <label className="mt-6 block text-sm font-semibold text-ink">
                    Preferred artist
                  </label>

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {artists.map((a) => (
                      <button
                        type="button"
                        key={a.id}
                        onClick={() => {
                          setArtistId(a.id);
                          setErrors((x) => ({ ...x, artist: "" }));
                        }}
                        className={`flex items-center gap-3 rounded-2xl border p-3 text-left ${
                          artistId === a.id
                            ? "border-brand-600 bg-brand-50 ring-2 ring-brand-100"
                            : "border-brand-100 hover:border-brand-300"
                        }`}
                      >
                        <img
                          src={a.profileImage}
                          alt={a.name}
                          className="h-14 w-14 rounded-xl object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-ink">
                            {a.name}
                          </p>

                          <p className="mt-1 text-xs text-muted">
                            {a.experience} · ★ {a.rating}
                          </p>

                          <p className="mt-1 text-sm font-bold text-brand-700">
                            From {money(a.price)}
                          </p>
                        </div>

                        {artistId === a.id && (
                          <CheckCircle2 size={18} className="text-brand-600" />
                        )}
                      </button>
                    ))}
                  </div>

                  {errors.artist && <Error>{errors.artist}</Error>}

                  <label className="mt-6 block text-sm font-semibold text-ink">
                    Full address
                  </label>

                  <textarea
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / flat, street, area"
                    className="mt-2 w-full rounded-2xl border border-brand-100 px-4 py-3"
                  />

                  {errors.address && <Error>{errors.address}</Error>}

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Field
                      label="City"
                      value={city}
                      onChange={(v) => {
                        setCity(v);
                        setErrors((x) => ({ ...x, city: "" }));
                      }}
                      error={errors.city}
                    />

                    <Field
                      label="Pincode"
                      value={pin}
                      onChange={(v) => setPin(v.replace(/\D/g, "").slice(0, 6))}
                      error={errors.pin}
                      placeholder="6-digit pincode"
                    />
                  </div>

                  <label className="mt-4 block text-sm font-semibold text-ink">
                    Special instructions (optional)
                  </label>

                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Design references, venue details, etc."
                    className="mt-2 w-full rounded-2xl border border-brand-100 px-4 py-3"
                  />
                </>
              )}

              {/* STEP 5: REVIEW AND SUBMIT */}
              {step === 4 && (
                <>
                  <Heading
                    n="5"
                    title="Review and send your request"
                    desc="Enter contact details and choose a payment preference."
                  />

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Your name"
                      value={name}
                      onChange={(v) => {
                        setName(v);
                        setErrors((x) => ({ ...x, name: "" }));
                      }}
                      error={errors.name}
                      placeholder="Full name"
                    />

                    <Field
                      label="Mobile number"
                      value={phone}
                      onChange={(v) =>
                        setPhone(v.replace(/\D/g, "").slice(0, 10))
                      }
                      error={errors.phone}
                      placeholder="10-digit mobile number"
                    />

                    <div className="sm:col-span-2">
                      <Field
                        label="Email (optional)"
                        value={email}
                        onChange={(v) => {
                          setEmail(v);
                          setErrors((x) => ({ ...x, email: "" }));
                        }}
                        error={errors.email}
                        placeholder="you@example.com"
                        type="email"
                      />
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl border border-brand-100 p-5">
                    <h3 className="font-semibold text-ink">
                      Payment preference
                    </h3>

                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setPayment("advance")}
                        className={`rounded-2xl border p-4 text-left ${
                          payment === "advance"
                            ? "border-brand-600 bg-brand-50"
                            : "border-brand-100"
                        }`}
                      >
                        <b className="text-ink">Pay 30% advance</b>

                        <p className="mt-2 text-sm text-muted">
                          {money(advance)} planned now, {money(total - advance)}{" "}
                          later
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPayment("full")}
                        className={`rounded-2xl border p-4 text-left ${
                          payment === "full"
                            ? "border-brand-600 bg-brand-50"
                            : "border-brand-100"
                        }`}
                      >
                        <b className="text-ink">Pay full amount</b>

                        <p className="mt-2 text-sm text-muted">
                          {money(total)} planned payment
                        </p>
                      </button>
                    </div>

                    <p className="mt-3 text-xs text-muted">
                      No payment gateway is connected. Selecting a preference
                      does not charge you.
                    </p>
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-2xl bg-red-50 p-4 text-sm leading-6 text-red-700"
                    >
                      {submitError}
                    </p>
                  )}

                  <p className="mt-5 rounded-2xl bg-brand-50 p-4 text-sm leading-6 text-muted">
                    <ShieldCheck
                      size={18}
                      className="mr-2 inline text-brand-600"
                    />
                    Your request will be saved to the server. It remains pending
                    until the MehandiHouse team confirms availability. No
                    payment will be taken.
                  </p>
                </>
              )}

              {/* Navigation and submit buttons */}
              <div className="mt-8 flex justify-between gap-3 border-t border-brand-100 pt-6">
                <button
                  type="button"
                  onClick={back}
                  disabled={step === 0 || submitting}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-200 px-5 py-3 text-sm font-semibold text-ink disabled:opacity-40"
                >
                  <ArrowLeft size={17} /> Back
                </button>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    Continue <ArrowRight size={17} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submit}
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? "Saving booking..."
                      : "Submit booking request"}
                    {!submitting && <Check size={17} />}
                  </button>
                )}
              </div>
            </div>
          </main>

          {/* Booking summary */}
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-[2rem] border border-brand-100 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-brand-700">
                BOOKING SUMMARY
              </p>

              <h2 className="mt-3 font-display text-2xl text-ink">
                {service?.title || "Choose a service"}
              </h2>

              <p className="mt-1 text-sm text-muted">{pack.name} package</p>

              {service && (
                <img
                  src={service.image}
                  alt={service.title}
                  className="mt-5 h-36 w-full rounded-2xl object-cover"
                />
              )}

              <div className="mt-5 space-y-3 border-b border-brand-100 pb-5 text-sm">
                <Row label="Package" value={money(packagePrice)} />

                {extras > 0 && (
                  <Row
                    label={`Additional people (${people - 1})`}
                    value={money(extras)}
                  />
                )}

                {travel > 0 && (
                  <Row label="Travel estimate" value={money(travel)} />
                )}
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-sm text-muted">Estimated total</p>

                  <p className="mt-1 text-3xl font-bold text-ink">
                    {money(total)}
                  </p>
                </div>

                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  Estimate
                </span>
              </div>

              <p className="mt-3 text-xs leading-5 text-muted">
                The backend independently calculates the saved booking price.
                The final price and availability require confirmation.
              </p>

              <div className="mt-6 space-y-3 border-t border-brand-100 pt-5 text-sm">
                <Row label="Date" value={prettyDate(date)} />
                <Row label="Time" value={time || "Not selected"} />
                <Row label="Artist" value={artist?.name || "Choose artist"} />
                <Row label="City" value={city || "Not entered"} />
              </div>

              <div className="mt-6 rounded-2xl bg-brand-50 p-4 text-xs leading-5 text-muted">
                <ShieldCheck size={17} className="mr-2 inline text-brand-600" />
                Booking requests are saved in the database. Payments and
                real-time availability are not connected yet.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Heading({ n, title, desc }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600">
        Step {n} of 5
      </p>

      <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
        {title}
      </h2>

      <p className="mt-3 leading-7 text-muted">{desc}</p>
    </div>
  );
}

function Error({ children }) {
  return <p className="mt-2 text-sm text-red-600">{children}</p>;
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 py-1">
      <span className="text-muted">{label}</span>

      <span className="max-w-[60%] break-words text-right font-semibold text-ink">
        {value}
      </span>
    </div>
  );
}

function Field({ label, value, onChange, error, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink">{label}</label>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-brand-100 px-4 py-3 outline-none focus:border-brand-400"
      />

      {error && <Error>{error}</Error>}
    </div>
  );
}
