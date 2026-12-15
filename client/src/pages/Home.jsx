import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Heart,
  Leaf,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import BookingSearch from "../components/home/BookingSearch";

const services = [
  {
    title: "Bridal Mehndi",
    text: "Detailed designs made for your most special day.",
    image:
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Engagement",
    text: "Elegant patterns for intimate celebrations.",
    image:
      "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Guest Mehndi",
    text: "Beautiful mehndi for family and wedding guests.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
  },
];

const artists = [
  {
    name: "Priya Mehndi Artist",
    city: "Patna",
    rating: "4.9",
    experience: "8+ years",
    price: "₹2,999",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Ananya Henna Studio",
    city: "Patna",
    rating: "4.8",
    experience: "6+ years",
    price: "₹2,499",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Sana Mehndi Art",
    city: "Patna",
    rating: "4.9",
    experience: "7+ years",
    price: "₹3,499",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
  },
];

const steps = [
  [
    "01",
    "Choose your service",
    "Tell us what kind of mehndi you need for your celebration.",
  ],
  [
    "02",
    "Pick your artist",
    "Explore portfolios, ratings, packages and availability.",
  ],
  [
    "03",
    "Book securely",
    "Confirm your date, location and payment in a few simple steps.",
  ],
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-50">
        <div className="absolute -right-28 -top-28 size-80 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="container-page grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              <Crown size={14} /> Trusted mehndi experiences
            </div>
            <h1 className="display-font max-w-2xl text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Beautiful mehndi for your{" "}
              <span className="text-brand-600">beautiful moments.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Discover talented mehndi artists, explore real designs and book
              the perfect experience for weddings, engagements and celebrations.
            </p>
            <div className="mt-8">
              <BookingSearch />
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand-600" /> Verified
                artists
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand-600" /> Secure
                booking
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand-600" /> Local
                support
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[530px]">
            <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1100&q=85"
                alt="Bridal mehndi design"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-5 rounded-2xl border border-white/70 bg-white p-4 shadow-xl sm:-left-8">
              <div className="flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-xl bg-brand-100 text-brand-700">
                  <Heart size={20} fill="currentColor" />
                </div>
                <div>
                  <div className="text-sm font-bold">Made for memories</div>
                  <div className="text-xs text-muted">
                    Loved by celebrations
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              Explore services
            </p>
            <h2 className="display-font mt-2 text-4xl font-bold sm:text-5xl">
              Mehndi for every occasion
            </h2>
          </div>
          <Link
            to="/services"
            className="hidden items-center gap-2 text-sm font-bold text-brand-700 sm:flex"
          >
            View all <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              to="/services"
              className="group overflow-hidden rounded-3xl bg-sand"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="display-font text-2xl font-bold">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {service.text}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
                  Explore <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sand py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              Featured artists
            </p>
            <h2 className="display-font mt-2 text-4xl font-bold sm:text-5xl">
              Meet artists you can trust
            </h2>
            <p className="mt-4 leading-7 text-muted">
              Browse portfolios, compare styles and choose an artist who matches
              your celebration.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {artists.map((artist) => (
              <article
                key={artist.name}
                className="overflow-hidden rounded-3xl border border-black/5 bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold">{artist.name}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {artist.city} · {artist.experience}
                      </p>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-bold">
                      <Star size={15} fill="currentColor" /> {artist.rating}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
                    <span className="text-sm text-muted">
                      Starting from <b className="text-ink">{artist.price}</b>
                    </span>
                    <Link
                      to="/artists"
                      className="text-sm font-bold text-brand-700"
                    >
                      View profile
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              Simple booking
            </p>
            <h2 className="display-font mt-2 text-4xl font-bold sm:text-5xl">
              From inspiration to celebration.
            </h2>
            <p className="mt-5 leading-7 text-muted">
              No endless calls or confusing enquiries. MehandiHouse is designed
              around a simple, transparent booking journey.
            </p>
          </div>
          <div className="space-y-3">
            {steps.map(([number, title, text]) => (
              <div
                key={number}
                className="flex gap-5 rounded-3xl border border-black/8 p-6"
              >
                <span className="display-font text-3xl font-bold text-brand-300">
                  {number}
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="overflow-hidden rounded-[2rem] bg-brand-700 px-7 py-12 text-white sm:px-12">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-brand-100">
                <Leaf size={17} /> Your special day deserves beautiful details
              </div>
              <h2 className="display-font mt-3 text-4xl font-bold">
                Ready to find your mehndi artist?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
                Explore artists and packages or start your booking journey
                today.
              </p>
            </div>
            <Link
              to="/artists"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 hover:bg-brand-50"
            >
              Explore artists <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
