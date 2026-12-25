import { ArrowRight, Clock3, Sparkles, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/services";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const serviceOrder = [
  "bridal-mehendi",
  "engagement-mehendi",
  "arabic-mehendi",
  "rajasthani-mehendi",
  "wedding-guest",
  "minimal-mehendi",
  "baby-shower",
  "party-festival",
];

const serviceContent = {
  "bridal-mehendi": {
    eyebrow: "Our signature experience",
    heading: "Bridal Mehendi",
    description:
      "Your wedding deserves something unforgettable. Discover intricate bridal mehendi designs with beautiful detailing, traditional motifs and personalized elements inspired by your story.",
    imagePosition: "left",
    button: "Explore Bridal Mehendi",
  },
  "engagement-mehendi": {
    eyebrow: "Celebrate your beginning",
    heading: "Engagement & Sangeet",
    description:
      "Make your pre-wedding celebrations even more special with elegant, camera-ready mehendi designs for engagement ceremonies, sangeet nights and other memorable occasions.",
    imagePosition: "right",
    button: "Explore Engagement Mehendi",
  },
  "arabic-mehendi": {
    eyebrow: "Graceful and contemporary",
    heading: "Arabic Mehendi",
    description:
      "Beautiful flowing floral trails, bold patterns and elegant negative spaces create a timeless look for those who love modern mehendi styles.",
    imagePosition: "left",
    button: "Explore Arabic Mehendi",
  },
  "rajasthani-mehendi": {
    eyebrow: "A celebration of tradition",
    heading: "Rajasthani Mehendi",
    description:
      "Discover traditional motifs, peacocks, florals and intricate storytelling patterns inspired by the rich heritage of Indian mehendi art.",
    imagePosition: "right",
    button: "Explore Rajasthani Mehendi",
  },
  "wedding-guest": {
    eyebrow: "For everyone celebrating",
    heading: "Guest & Party Mehendi",
    description:
      "Bring your celebrations together with beautiful and convenient mehendi designs for friends, family, bridesmaids and wedding guests.",
    imagePosition: "left",
    button: "Explore Guest Mehendi",
  },
  "minimal-mehendi": {
    eyebrow: "Less, but beautiful",
    heading: "Minimal Mehendi",
    description:
      "Delicate florals, fine lines and graceful patterns for those who prefer a subtle and elegant mehendi look.",
    imagePosition: "right",
    button: "Explore Minimal Mehendi",
  },
  "baby-shower": {
    eyebrow: "A special new beginning",
    heading: "Baby Shower Mehendi",
    description:
      "Celebrate a beautiful new chapter with sweet, thoughtful mehendi designs for baby showers, godh bharai and family gatherings.",
    imagePosition: "left",
    button: "Explore Baby Shower Mehendi",
  },
  "party-festival": {
    eyebrow: "Celebrate every occasion",
    heading: "Festive & Event Mehendi",
    description:
      "From festivals and birthdays to college celebrations and special events, make every gathering more colourful with beautiful mehendi.",
    imagePosition: "right",
    button: "Explore Event Mehendi",
  },
};

export default function Services() {
  const orderedServices = serviceOrder
    .map((id) => services.find((service) => service.id === id))
    .filter(Boolean);

  return (
    <main className="bg-[#fffdf9]">
      {/* PAGE INTRO */}
      <section className="bg-[#f8f0e8] px-6 py-20 text-center sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#9b7656]">
            <Sparkles size={15} />
            Our Mehendi Services
          </div>

          <h1 className="mt-6 font-serif text-5xl leading-tight text-[#39251e] sm:text-7xl">
            Mehendi for every
            <span className="block italic text-[#a16b4d]">
              moment that matters.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#786a62] sm:text-base">
            From the bride's hands to every guest at your celebration, we bring
            the same love, care and attention to every mehendi design. Discover
            an experience made for your special moments.
          </p>

          <Link
            to="/booking"
            className="mt-9 inline-flex items-center gap-3 bg-[#743d31] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#522b23]"
          >
            Book Your Mehendi
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 sm:py-24">
        <div className="space-y-20 sm:space-y-28">
          {orderedServices.map((service, index) => {
            const content = serviceContent[service.id];
            const imageLeft = index % 2 === 0;

            return (
              <article
                key={service.id}
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  imageLeft ? "" : "lg:[&>div:first-child]:order-2"
                }`}
              >
                {/* IMAGE */}
                <Link
                  to={`/services/${service.id}`}
                  className="group relative block overflow-hidden"
                >
                  <div className="aspect-[5/4] overflow-hidden bg-[#f3e9df]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>

                  <div className="absolute bottom-5 left-5 bg-[#fffdf9]/95 px-5 py-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#95694d]">
                      MehendiHouse
                    </span>
                  </div>
                </Link>

                {/* CONTENT */}
                <div className="py-3 lg:px-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a17b59]">
                    {content.eyebrow}
                  </p>

                  <h2 className="mt-5 font-serif text-4xl leading-tight text-[#39251e] sm:text-5xl">
                    {content.heading}
                  </h2>

                  <p className="mt-6 text-sm leading-8 text-[#786a62] sm:text-base">
                    {content.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-[#806c60]">
                    <span className="flex items-center gap-2">
                      <Sparkles size={15} className="text-[#a17b59]" />
                      {service.category}
                    </span>

                    <span className="flex items-center gap-2">
                      <Clock3 size={15} className="text-[#a17b59]" />
                      {service.duration}
                    </span>
                  </div>

                  <div className="mt-8 border-t border-[#e9dfd4] pt-6">
                    <p className="text-xs text-[#8b7a70]">{service.unit}</p>

                    <p className="mt-1 font-serif text-3xl text-[#60382e]">
                      {money.format(service.price)}
                    </p>

                    <Link
                      to={`/services/${service.id}`}
                      className="mt-6 inline-flex items-center gap-3 bg-[#743d31] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#522b23]"
                    >
                      {content.button}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ENQUIRY CTA */}
      <section className="bg-[#f8f0e8] px-6 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-2xl">
          <MessageCircle size={30} className="mx-auto text-[#95694d]" />

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
            Need help choosing?
          </p>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#39251e] sm:text-5xl">
            Let's find the perfect mehendi experience.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#786a62]">
            Tell us about your occasion, date and preferences. We'll help you
            choose a suitable service and package.
          </p>

          <Link
            to="/booking"
            className="mt-8 inline-flex items-center gap-3 bg-[#743d31] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#522b23]"
          >
            Enquire & Book
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
