import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Check,
  Clock3,
  Languages,
  MapPin,
  MessageCircle,
  Star,
  Sparkles,
} from "lucide-react";
import { artists } from "../data/artists";

const statusLabel = {
  available: "Available",
  few: "Few slots",
  busy: "Booked",
};

export default function ArtistDetails() {
  const { artistId } = useParams();
  const artist = artists.find((item) => item.id === artistId);

  const related = useMemo(() => {
    if (!artist) return [];
    return artists
      .filter(
        (item) =>
          item.id !== artist.id &&
          item.specialties.some((x) => artist.specialties.includes(x)),
      )
      .slice(0, 3);
  }, [artist]);

  if (!artist) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl text-ink">Artist not found</h1>
        <p className="mt-3 text-muted">
          This artist profile may have been removed or is not available yet.
        </p>
        <Link
          to="/artists"
          className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
        >
          Back to artists
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            to="/artists"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand-700"
          >
            <ArrowLeft size={17} /> All artists
          </Link>

          <div className="mt-6 overflow-hidden rounded-[2rem] border border-brand-100 bg-white shadow-sm">
            <div className="relative h-56 sm:h-72">
              <img
                src={artist.coverImage}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="relative px-5 pb-7 sm:px-8 sm:pb-9">
              <div className="-mt-20 flex flex-col gap-5 sm:-mt-24 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-end gap-4">
                  <img
                    src={artist.profileImage}
                    alt={artist.name}
                    className="h-32 w-32 rounded-3xl border-4 border-white object-cover shadow-lg sm:h-40 sm:w-40"
                  />
                  <div className="pb-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="font-display text-4xl text-ink">
                        {artist.name}
                      </h1>
                      {artist.verified && (
                        <BadgeCheck className="text-brand-600" size={23} />
                      )}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={15} /> {artist.city}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Star
                          size={15}
                          fill="currentColor"
                          className="text-amber-500"
                        />{" "}
                        {artist.rating} ({artist.reviewCount} reviews)
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  to={`/booking?artist=${artist.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700"
                >
                  <CalendarDays size={18} /> Check availability
                </Link>
              </div>

              <div className="mt-8 grid gap-4 border-y border-brand-100 py-5 sm:grid-cols-4">
                <Stat label="Experience" value={artist.experience} />
                <Stat
                  label="Starting price"
                  value={`₹${artist.price.toLocaleString("en-IN")}`}
                />
                <Stat label="Rating" value={`${artist.rating}/5`} />
                <Stat label="Reviews" value={`${artist.reviewCount}+`} />
              </div>

              <div className="mt-7 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
                    About the artist
                  </p>
                  <p className="mt-3 max-w-3xl text-base leading-8 text-muted">
                    {artist.bio}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {artist.specialties.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-brand-50 p-5">
                  <div className="flex items-center gap-2 font-semibold text-ink">
                    <Languages size={18} className="text-brand-600" /> Languages
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {artist.languages.join(" · ")}
                  </p>
                  <div className="mt-5 flex items-center gap-2 font-semibold text-ink">
                    <Clock3 size={18} className="text-brand-600" /> Service
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {artist.serviceTypes.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
              Portfolio
            </p>
            <h2 className="mt-2 font-display text-4xl text-ink">
              A look at the work
            </h2>
          </div>
          <span className="hidden text-sm text-muted sm:block">
            Sample portfolio for frontend development
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
          {artist.portfolioImages.map((image, index) => (
            <div
              key={image}
              className={`overflow-hidden rounded-3xl ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
            >
              <img
                src={image}
                alt={`${artist.name} portfolio ${index + 1}`}
                className="h-full min-h-48 w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
                Availability
              </p>
              <h2 className="mt-2 font-display text-4xl text-ink">
                Plan your date
              </h2>
              <p className="mt-3 text-muted">
                This is a frontend preview. Live artist calendars will come from
                the backend in the booking phase.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {artist.availability.map((slot) => (
                  <div
                    key={slot.date}
                    className="rounded-2xl border border-brand-100 bg-white p-4 text-center"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Oct
                    </p>
                    <p className="mt-1 text-lg font-bold text-ink">
                      {slot.date.replace("Oct ", "")}
                    </p>
                    <span
                      className={`mt-3 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                        slot.status === "available"
                          ? "bg-emerald-50 text-emerald-700"
                          : slot.status === "few"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-red-50 text-red-600"
                      }`}
                    >
                      {statusLabel[slot.status]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-ink p-7 text-white">
              <Sparkles className="text-brand-300" size={24} />
              <h3 className="mt-4 font-display text-3xl">
                Ready to book {artist.name}?
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Select your mehendi service, date, location and package. The
                booking wizard will calculate the final price before payment.
              </p>
              <Link
                to={`/booking?artist=${artist.id}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-ink transition hover:bg-brand-100"
              >
                Start booking <CalendarDays size={18} />
              </Link>
              <button className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5">
                <MessageCircle size={17} /> Ask a question
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            You may also like
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink">
            Similar artists
          </h2>
        </div>
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.id}
              to={`/artists/${item.id}`}
              className="group overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-sm"
            >
              <img
                src={item.profileImage}
                alt={item.name}
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl text-ink">
                    {item.name}
                  </h3>
                  <span className="flex items-center gap-1 text-sm font-semibold text-amber-600">
                    <Star size={14} fill="currentColor" /> {item.rating}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {item.specialties.join(" · ")}
                </p>
                <p className="mt-4 font-semibold text-ink">
                  From ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1 text-lg font-bold text-ink">{value}</p>
    </div>
  );
}
