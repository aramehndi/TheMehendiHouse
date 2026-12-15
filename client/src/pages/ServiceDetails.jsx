import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Heart,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getService, services } from "../data/services";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const packages = [
  {
    name: "Classic",
    priceMultiplier: 1,
    description: "A beautiful, elegant option for smaller celebrations.",
    points: ["One mehndi artist", "Standard design selection", "Up to 2 hours"],
  },
  {
    name: "Signature",
    priceMultiplier: 1.65,
    description: "A more detailed experience with personalised design work.",
    points: [
      "Experienced artist",
      "Custom design consultation",
      "Up to 4 hours",
      "Reference design support",
    ],
    featured: true,
  },
  {
    name: "Royal",
    priceMultiplier: 2.3,
    description: "Our premium experience for large and important celebrations.",
    points: [
      "Senior artist",
      "Premium custom detailing",
      "Extended service",
      "Priority support",
    ],
  },
];

export default function ServiceDetails() {
  const { serviceId } = useParams();
  const service = getService(serviceId);

  if (!service) {
    return (
      <section className="container-page py-24 text-center">
        <h1 className="display-font text-5xl font-bold">Service not found</h1>
        <Link
          to="/services"
          className="mt-7 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white"
        >
          Back to services
        </Link>
      </section>
    );
  }

  const related = services
    .filter(
      (item) => item.id !== service.id && item.category === service.category,
    )
    .slice(0, 3);

  return (
    <>
      <section className="bg-brand-50">
        <div className="container-page py-6">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700"
          >
            <ArrowLeft size={16} /> All services
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div className="overflow-hidden rounded-[2rem]">
              <img
                src={service.image}
                alt={service.title}
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
                {service.category}
              </span>
              <h1 className="display-font mt-3 text-5xl font-bold leading-tight sm:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 text-base leading-7 text-muted">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-700 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <Info
                  icon={<Clock3 size={17} />}
                  title="Duration"
                  value={service.duration}
                />
                <Info
                  icon={<MapPin size={17} />}
                  title="Service"
                  value="At your location"
                />
              </div>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs text-muted">{service.unit}</p>
                  <p className="text-3xl font-extrabold">
                    {money.format(service.price)}
                  </p>
                </div>
                <Link
                  to={`/booking?service=${service.id}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-brand-700"
                >
                  Check availability <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-18 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
            Packages
          </p>
          <h2 className="display-font mt-2 text-4xl font-bold">
            Choose how you want it.
          </h2>
          <p className="mt-3 leading-7 text-muted">
            These package levels are placeholders for now. Later, the admin
            panel will control the actual packages and pricing.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {packages.map((item) => {
            const price = Math.round(service.price * item.priceMultiplier);
            return (
              <article
                key={item.name}
                className={`relative rounded-3xl border p-7 ${item.featured ? "border-brand-300 bg-brand-50 shadow-lg" : "border-black/8 bg-white"}`}
              >
                {item.featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-brand-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Recommended
                  </span>
                )}
                <h3 className="display-font text-3xl font-bold">{item.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-muted">
                  {item.description}
                </p>
                <p className="mt-6 text-3xl font-extrabold">
                  {money.format(price)}
                </p>

                <div className="mt-6 space-y-3 border-t border-black/8 pt-6">
                  {item.points.map((point) => (
                    <div key={point} className="flex gap-2 text-sm">
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-brand-600"
                      />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/booking?service=${service.id}&package=${item.name.toLowerCase()}`}
                  className="mt-7 flex items-center justify-center gap-2 rounded-2xl border border-brand-200 px-4 py-3 text-sm font-bold text-brand-700 hover:bg-brand-100"
                >
                  Select package <ArrowRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-sand py-18 sm:py-20">
        <div className="container-page grid gap-5 md:grid-cols-3">
          <Benefit
            icon={<ShieldCheck />}
            title="Verified artists"
            text="We aim to keep the platform focused on trusted, quality service providers."
          />
          <Benefit
            icon={<Heart />}
            title="Design flexibility"
            text="Bring your reference designs and discuss the look you want."
          />
          <Benefit
            icon={<Sparkles />}
            title="Made for occasions"
            text="Packages can be customised around your event and guest count."
          />
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-page py-20">
          <h2 className="display-font text-4xl font-bold">You may also like</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.id}`}
                className="group overflow-hidden rounded-3xl bg-sand"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="display-font text-2xl font-bold">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
                    Explore <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function Info({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-black/7 bg-white p-4">
      <div className="text-brand-600">{icon}</div>
      <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
        {title}
      </p>
      <p className="mt-1 text-sm font-bold">{value}</p>
    </div>
  );
}

function Benefit({ icon, title, text }) {
  return (
    <div className="rounded-3xl bg-white p-7">
      <div className="grid size-11 place-items-center rounded-xl bg-brand-100 text-brand-700">
        {icon}
      </div>
      <h3 className="mt-5 font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
    </div>
  );
}
