import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getService, services } from "../data/services";
import { packages } from "../data/packages";
import GalleryCredit from "../components/gallery/GalleryCredit";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const benefits = [
  {
    icon: <Sparkles size={23} />,
    title: "Beautiful detailing",
    description: "Carefully created patterns with attention to every detail.",
  },
  {
    icon: <Leaf size={23} />,
    title: "Quality materials",
    description:
      "A comfortable application experience using quality mehendi materials.",
  },
  {
    icon: <Heart size={23} />,
    title: "Personalized designs",
    description:
      "Bring your inspiration and preferences to create a look you love.",
  },
  {
    icon: <ShieldCheck size={23} />,
    title: "Easy booking",
    description:
      "Choose your service and package through a simple booking process.",
  },
];

export default function ServiceDetails() {
  const { serviceId } = useParams();
  const service = getService(serviceId);

  if (!service) {
    return (
      <div className="section section-ivory grid min-h-[60vh] place-items-center">
        <div className="container-wide text-center">
          <p className="eyebrow eyebrow-gold">Service details</p>
          <h1 className="section-heading section-heading-center">
            Service not found
          </h1>
          <p className="section-copy mx-auto mt-4">
            The service you are looking for may no longer be available.
          </p>
          <Link to="/services" className="btn btn-primary mt-8">
            <ArrowLeft size={16} />
            Back to services
          </Link>
        </div>
      </div>
    );
  }

  const related = services.filter((item) => item.id !== service.id).slice(0, 3);
  const showPackages =
    service.id === "bridal-mehendi" || service.id === "wedding-guest";

  return (
    <div className="bg-ivory">
      <div className="container-wide pt-6">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-burgundy-700 transition-colors hover:text-gold-dark"
        >
          <ArrowLeft size={15} />
          All services
        </Link>
      </div>

      <section className="section section-ivory">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <figure className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/45 sm:-inset-4" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-beige">
              <img
                src={service.image}
                alt={service.imageCredit.alt}
                width={service.imageCredit.width}
                height={service.imageCredit.height}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <figcaption className="absolute bottom-4 left-4 rounded-xl border border-gold/30 bg-ivory/95 px-4 py-3 shadow-md">
              <p className="font-serif text-lg font-semibold text-burgundy-900">
                The Mehendi House
              </p>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                {service.category} collection
              </p>
            </figcaption>
            <GalleryCredit item={service.imageCredit} className="mt-5" />
          </figure>

          <div className="lg:py-8">
            <p className="eyebrow eyebrow-gold">{service.category} collection</p>
            <h1 className="section-heading mt-4">{service.title}</h1>
            <p className="section-copy mt-6">{service.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold/30 bg-cream px-4 py-2 text-xs font-medium text-burgundy-800"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="card-luxury p-5">
                <Clock3 size={20} className="text-gold-dark" />
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                  Approximate duration
                </p>
                <p className="mt-2 font-serif text-xl font-semibold text-burgundy-900">
                  {service.duration}
                </p>
              </div>
              <div className="card-luxury p-5">
                <Sparkles size={20} className="text-gold-dark" />
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                  Starting price
                </p>
                <p className="mt-2 font-serif text-xl font-semibold text-burgundy-900">
                  {money.format(service.price)}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-beige/80 pt-6">
              <p className="text-xs text-muted">{service.unit}</p>
              <p className="mt-1 font-serif text-4xl font-semibold text-burgundy-800">
                {money.format(service.price)}
              </p>
              <Link
                to={`/booking?service=${service.id}`}
                className="btn btn-primary btn-lg mt-6 w-full sm:w-auto"
              >
                Book this service
                <ArrowRight size={17} />
              </Link>
              <p className="mt-4 max-w-lg text-xs leading-6 text-muted">
                Final pricing may vary depending on your design, coverage and
                event requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container-narrow text-center">
          <p className="eyebrow eyebrow-gold">The experience</p>
          <h2 className="section-heading section-heading-center">
            Every detail makes your celebration special.
          </h2>
          <p className="section-copy mx-auto mt-5">
            At MehendiHouse, we believe every occasion deserves beautiful
            mehendi art. Choose your preferred design, share your inspiration
            and let us help you create something memorable.
          </p>
        </div>
      </section>

      {showPackages && (
        <section className="section section-ivory">
          <div className="container-wide">
            <header className="mx-auto max-w-3xl text-center">
              <p className="eyebrow eyebrow-gold">Our packages</p>
              <h2 className="section-heading section-heading-center">
                Choose your experience.
              </h2>
              <p className="section-copy mx-auto mt-4">
                Explore package options and select the experience that suits
                your celebration.
              </p>
            </header>

            <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
              {packages.map((item) => {
                const price = item.startingPrice;

                return (
                  <article
                    key={item.id}
                    className={`card-luxury relative flex h-full flex-col p-6 sm:p-7 ${
                      item.popular ? "border-gold/70 ring-1 ring-gold/40" : ""
                    }`}
                  >
                    {item.popular && (
                      <span className="absolute right-4 top-4 rounded-full bg-burgundy-800 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-ivory">
                        Popular choice
                      </span>
                    )}
                    <h3 className="font-serif text-3xl font-bold text-burgundy-900">
                      {item.name}
                    </h3>
                    <p className="mt-3 min-h-12 max-w-sm text-sm font-medium leading-6 text-muted">
                      {item.description}
                    </p>
                    <div className="mt-6 border-y border-beige/80 py-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">
                        Starting from
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-burgundy-800">
                        {money.format(price)}
                      </p>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-cream p-4 text-xs font-semibold text-ink">
                      <p><span className="font-bold">Time:</span> {item.time}</p>
                      <p><span className="font-bold">Team:</span> {item.team}</p>
                      <p className="col-span-2"><span className="font-bold">Booking:</span> {item.bookingAdvance}</p>
                    </div>
                    <ul className="mt-6 flex-1 space-y-3">
                      {item.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm font-semibold leading-5 text-ink"
                        >
                          <Check
                            size={17}
                            className="mt-0.5 shrink-0 text-gold-dark"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/booking?service=${service.id}&package=${item.id}`}
                      className={`btn mt-7 w-full ${
                        item.popular ? "btn-primary" : "btn-outline"
                      }`}
                    >
                      Choose {item.name}
                      <ArrowRight size={16} />
                    </Link>
                  </article>
                );
              })}
            </div>

            <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-6 text-muted">
              Package prices shown are indicative calculations based on the
              service starting price. Confirm final package pricing and
              inclusions before accepting bookings.
            </p>
          </div>
        </section>
      )}

      <section className="section section-cream">
        <div className="container-wide">
          <header className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-gold">The Mehendi House difference</p>
            <h2 className="section-heading section-heading-center">
              An experience made with care.
            </h2>
          </header>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="card-luxury flex h-full flex-col items-center p-6 text-center"
              >
                <div className="grid size-14 place-items-center rounded-full border border-gold/35 bg-ivory text-burgundy-700">
                  {benefit.icon}
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-burgundy-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-ivory">
          <div className="container-wide">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow eyebrow-gold">Explore more</p>
                <h2 className="section-heading">You may also love.</h2>
              </div>
              <Link
                to="/services"
                className="btn btn-outline shrink-0"
              >
                All services
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="card-luxury overflow-hidden"
                >
                  <Link
                    to={`/services/${item.id}`}
                    aria-label={`View ${item.title} details`}
                    className="group block aspect-[4/3] overflow-hidden bg-beige"
                  >
                    <img
                      src={item.image}
                      alt={item.imageCredit.alt}
                      width={item.imageCredit.width}
                      height={item.imageCredit.height}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <GalleryCredit
                    item={item.imageCredit}
                    className="px-5 pt-3"
                  />
                  <div className="flex items-center justify-between gap-3 p-5">
                    <Link
                      to={`/services/${item.id}`}
                      className="group min-w-0"
                    >
                      <h3 className="font-serif text-xl font-semibold text-burgundy-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted">
                        Starting from {money.format(item.price)}
                      </p>
                    </Link>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-burgundy-700 transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-burgundy">
        <div className="container-wide max-w-3xl text-center">
          <p className="eyebrow eyebrow-gold">Make it memorable</p>
          <h2 className="section-heading section-heading-center">
            Ready to plan your special occasion?
          </h2>
          <p className="section-copy mx-auto mt-5">
            Choose your preferred service and request a booking for your date.
          </p>
          <Link
            to={`/booking?service=${service.id}`}
            className="btn btn-primary btn-lg mt-8"
          >
            Book this service
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
