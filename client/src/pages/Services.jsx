import { ArrowRight, Clock3, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import GalleryCredit from "../components/gallery/GalleryCredit";
import { services } from "../data/services";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const serviceOrder = [
  "bridal-mehendi",
  "engagement-mehendi",
  "festival-mehendi",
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
    button: "Explore Bridal Mehendi",
  },
  "engagement-mehendi": {
    eyebrow: "Celebrate your beginning",
    heading: "Engagement & Sangeet",
    description:
      "Make your pre-wedding celebrations even more special with elegant, camera-ready mehendi designs for engagement ceremonies, sangeet nights and other memorable occasions.",
    button: "Explore Engagement Mehendi",
  },
  "festival-mehendi": {
    eyebrow: "Celebrate every occasion",
    heading: "Festival Mehendi",
    description:
      "Discover beautiful mehendi designs for festive gatherings, family celebrations and joyful occasions.",
    button: "Explore Festival Mehendi",
  },
  "rajasthani-mehendi": {
    eyebrow: "A celebration of tradition",
    heading: "Rajasthani Mehendi",
    description:
      "Discover traditional motifs, peacocks, florals and intricate storytelling patterns inspired by the rich heritage of Indian mehendi art.",
    button: "Explore Rajasthani Mehendi",
  },
  "wedding-guest": {
    eyebrow: "For everyone celebrating",
    heading: "Guest & Party Mehendi",
    description:
      "Bring your celebrations together with beautiful and convenient mehendi designs for friends, family, bridesmaids and wedding guests.",
    button: "Explore Guest Mehendi",
  },
  "minimal-mehendi": {
    eyebrow: "Less, but beautiful",
    heading: "Minimal Mehendi",
    description:
      "Delicate florals, fine lines and graceful patterns for those who prefer a subtle and elegant mehendi look.",
    button: "Explore Minimal Mehendi",
  },
  "baby-shower": {
    eyebrow: "A special new beginning",
    heading: "Baby Shower Mehendi",
    description:
      "Celebrate a beautiful new chapter with sweet, thoughtful mehendi designs for baby showers, godh bharai and family gatherings.",
    button: "Explore Baby Shower Mehendi",
  },
  "party-festival": {
    eyebrow: "Celebrate every occasion",
    heading: "Festive & Event Mehendi",
    description:
      "From festivals and birthdays to college celebrations and special events, make every gathering more colourful with beautiful mehendi.",
    button: "Explore Event Mehendi",
  },
};

export default function Services() {
  const orderedServices = serviceOrder
    .map((id) => services.find((service) => service.id === id))
    .filter(Boolean);

  return (
    <div>
      <section className="section section-cream">
        <div className="container-wide">
          <header className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-gold inline-flex items-center gap-2">
              <Sparkles size={15} />
              Our mehendi services
            </p>
            <h1 className="section-heading section-heading-center mt-4">
              Mehendi for every
              <span className="block italic text-burgundy-600">
                moment that matters.
              </span>
            </h1>
            <p className="section-copy mx-auto mt-6">
              Explore the available services and choose an experience for your
              celebration.
            </p>
            <Link to="/booking" className="btn btn-primary btn-lg mt-8">
              Book your mehendi
              <ArrowRight size={17} />
            </Link>
          </header>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container-wide">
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
                  <div>
                    <Link
                      to={`/services/${service.id}`}
                      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
                      className="group relative block overflow-hidden rounded-3xl bg-beige shadow-[0_16px_40px_rgba(57,16,25,0.1)]"
                      aria-label={`View ${service.title} details`}
                    >
                      <div className="aspect-[5/4] overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.imageCredit.alt}
                          width={service.imageCredit.width}
                          height={service.imageCredit.height}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </div>
                      <span className="absolute bottom-4 left-4 rounded-full border border-gold/30 bg-ivory/95 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-burgundy-800">
                        {service.category}
                      </span>
                    </Link>
                    <GalleryCredit
                      item={service.imageCredit}
                      className="mt-3 px-1"
                    />
                  </div>

                  <div className="py-3 lg:px-4">
                    <p className="eyebrow eyebrow-gold">{content.eyebrow}</p>
                    <h2 className="section-heading mt-4">{content.heading}</h2>
                    <p className="section-copy mt-5">{content.description}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted">
                      <span className="flex items-center gap-2">
                        <Sparkles size={16} className="text-gold-dark" />
                        {service.category}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock3 size={16} className="text-gold-dark" />
                        {service.duration}
                      </span>
                    </div>

                    <div className="mt-7 border-t border-beige/80 pt-5">
                      <p className="text-xs text-muted">{service.unit}</p>
                      <p className="mt-1 font-serif text-3xl font-semibold text-burgundy-800">
                        {money.format(service.price)}
                      </p>
                      <Link
                        to={`/services/${service.id}`}
                        className="btn btn-outline mt-6"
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
        </div>
      </section>

      <section className="section section-burgundy">
        <div className="container-wide max-w-3xl text-center">
          <MessageCircle
            size={30}
            className="mx-auto text-gold-light"
            aria-hidden="true"
          />
          <p className="eyebrow eyebrow-gold mt-5">Need help choosing?</p>
          <h2 className="section-heading section-heading-center">
            Let’s find the right mehendi experience.
          </h2>
          <p className="section-copy mx-auto mt-5">
            Share your occasion and preferences through the booking form.
          </p>
          <Link to="/booking" className="btn btn-primary btn-lg mt-8">
            Enquire and book
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
