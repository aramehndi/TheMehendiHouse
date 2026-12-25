import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Clock3,
  Heart,
  Leaf,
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
    id: "classic",
    name: "Classic",
    multiplier: 1,
    description: "Beautiful and elegant designs for your celebration.",
    features: [
      "Traditional design selection",
      "Personalized design discussion",
      "Quality mehendi application",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    multiplier: 1.65,
    description: "More detailed designs with a personalized touch.",
    features: [
      "Detailed design selection",
      "Customized design consultation",
      "Reference design support",
      "Extended design detailing",
    ],
    featured: true,
  },
  {
    id: "royal",
    name: "Royal",
    multiplier: 2.3,
    description: "An elaborate mehendi experience for special occasions.",
    features: [
      "Premium design selection",
      "Personalized design consultation",
      "Intricate detailing",
      "Extended service experience",
    ],
  },
];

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
      <main className="min-h-[60vh] bg-[#fffdf9] px-6 py-24 text-center">
        <h1 className="font-serif text-5xl text-[#39251e]">
          Service not found
        </h1>

        <p className="mt-4 text-sm text-[#81736b]">
          The service you are looking for may no longer be available.
        </p>

        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 bg-[#743d31] px-7 py-4 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} />
          Back to services
        </Link>
      </main>
    );
  }

  const related = services.filter((item) => item.id !== service.id).slice(0, 3);

  return (
    <main className="bg-[#fffdf9]">
      {/* BREADCRUMB */}
      <div className="mx-auto max-w-[1280px] px-6 pt-7">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#89634e] transition hover:text-[#60382e]"
        >
          <ArrowLeft size={15} />
          All Services
        </Link>
      </div>

      {/* SERVICE HERO */}
      <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-8 sm:pb-28 sm:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-[#f5e9dc]">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-5 right-5 bg-[#fffdf9] px-6 py-5 shadow-xl sm:right-8">
              <p className="font-serif text-xl text-[#60382e]">MehendiHouse</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-[#a17b59]">
                The art of celebration
              </p>
            </div>
          </div>

          <div className="py-5 lg:pl-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
              {service.category} Collection
            </p>

            <h1 className="mt-6 font-serif text-5xl leading-tight text-[#39251e] sm:text-6xl">
              {service.title}
            </h1>

            <p className="mt-7 text-base leading-8 text-[#786a62]">
              {service.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[#e8dcd0] bg-[#faf5ef] px-4 py-2 text-xs text-[#765b49]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4">
              <div className="border border-[#eadfd4] p-5">
                <Clock3 size={20} className="text-[#9b7656]" />
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-[#907b6d]">
                  Approximate duration
                </p>
                <p className="mt-2 font-serif text-xl text-[#493127]">
                  {service.duration}
                </p>
              </div>

              <div className="border border-[#eadfd4] p-5">
                <Sparkles size={20} className="text-[#9b7656]" />
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-[#907b6d]">
                  Starting price
                </p>
                <p className="mt-2 font-serif text-xl text-[#493127]">
                  {money.format(service.price)}
                </p>
              </div>
            </div>

            <div className="mt-9 border-t border-[#e9dfd4] pt-7">
              <p className="text-xs text-[#907b6d]">{service.unit}</p>

              <p className="mt-1 font-serif text-4xl text-[#60382e]">
                {money.format(service.price)}
              </p>

              <Link
                to={`/booking?service=${service.id}`}
                className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-[#743d31] px-7 py-5 text-sm font-semibold text-white transition hover:bg-[#522b23] sm:w-auto"
              >
                Book This Service
                <ArrowRight size={17} />
              </Link>

              <p className="mt-4 text-xs leading-6 text-[#95847a]">
                Final pricing may vary depending on your design, coverage and
                event requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#f8f0e8] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
            The experience
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#39251e] sm:text-5xl">
            Every detail makes your celebration special.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#786a62] sm:text-base">
            At MehendiHouse, we believe every occasion deserves beautiful mehendi
            art. Choose your preferred design, share your inspiration and let us
            help you create something memorable.
          </p>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
              Our Packages
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#39251e] sm:text-5xl">
              Choose your experience
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#786a62]">
              Explore our package options and select the experience that suits
              your celebration.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {packages.map((item) => {
              const price = Math.round(service.price * item.multiplier);

              return (
                <article
                  key={item.id}
                  className={`relative border p-7 sm:p-8 ${
                    item.featured
                      ? "border-[#a17b59] bg-[#faf3eb]"
                      : "border-[#e9dfd4] bg-white"
                  }`}
                >
                  {item.featured && (
                    <span className="absolute right-5 top-5 bg-[#743d31] px-3 py-2 text-[9px] font-semibold uppercase tracking-widest text-white">
                      Popular Choice
                    </span>
                  )}

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a17b59]">
                    MehendiHouse
                  </p>

                  <h3 className="mt-5 font-serif text-3xl text-[#493127]">
                    {item.name}
                  </h3>

                  <p className="mt-3 min-h-[52px] text-sm leading-6 text-[#81736b]">
                    {item.description}
                  </p>

                  <div className="mt-7 border-b border-[#e9dfd4] pb-7">
                    <p className="text-xs text-[#907b6d]">Starting from</p>

                    <p className="mt-2 font-serif text-4xl text-[#60382e]">
                      {money.format(price)}
                    </p>
                  </div>

                  <div className="mt-7 space-y-4">
                    {item.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#65564e]"
                      >
                        <Check
                          size={17}
                          className="mt-0.5 shrink-0 text-[#98704f]"
                        />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link
                    to={`/booking?service=${service.id}&package=${item.id}`}
                    className={`mt-9 flex items-center justify-center gap-2 px-5 py-4 text-sm font-semibold transition ${
                      item.featured
                        ? "bg-[#743d31] text-white hover:bg-[#522b23]"
                        : "border border-[#80513b] text-[#80513b] hover:bg-[#80513b] hover:text-white"
                    }`}
                  >
                    Choose {item.name}
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-6 text-[#95847a]">
            Package prices shown are indicative calculations based on the
            service starting price. Confirm final package pricing and inclusions
            before accepting bookings.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#f8f3ed] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
              The MehendiHouse Difference
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#39251e] sm:text-5xl">
              An experience made with care
            </h2>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto grid size-16 place-items-center rounded-full bg-[#efe1d3] text-[#95694d]">
                  {benefit.icon}
                </div>

                <h3 className="mt-5 font-serif text-2xl text-[#493127]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#81736b]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1180px] px-6 py-20 sm:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
                Explore More
              </p>

              <h2 className="mt-4 font-serif text-4xl text-[#39251e]">
                You may also love
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#80513b]"
            >
              All Services
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} to={`/services/${item.id}`} className="group">
                <div className="aspect-[4/5] overflow-hidden bg-[#f5e9dc]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 py-5">
                  <div>
                    <h3 className="font-serif text-2xl text-[#493127]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs text-[#907b6d]">
                      Starting from {money.format(item.price)}
                    </p>
                  </div>

                  <ArrowRight
                    size={20}
                    className="shrink-0 text-[#95694d] transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="bg-[#60382e] px-6 py-20 text-center text-white sm:py-24">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e8c9a7]">
            Make it memorable
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
            Ready to plan your special occasion?
          </h2>

          <p className="mt-5 text-sm leading-7 text-white/75">
            Choose your preferred service and book your date with MehendiHouse.
          </p>

          <Link
            to={`/booking?service=${service.id}`}
            className="mt-8 inline-flex items-center gap-3 bg-[#f5e9dc] px-8 py-4 text-sm font-semibold text-[#60382e] transition hover:bg-white"
          >
            Book This Service
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
