import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Heart,
  Instagram,
  Palette,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/services";
import { galleryItems } from "../data/gallery";
import { packages } from "../data/packages";
import { businessInfo } from "../data/business";
import GalleryCredit from "../components/gallery/GalleryCredit";

const servicePrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const packageArtwork = {
  classic: galleryItems.find((item) => item.id === "arabic-floral-trail"),
  signature: galleryItems.find((item) => item.id === "bridal-mehndi-story"),
  royal: galleryItems.find((item) => item.id === "bridal-palms"),
};

const benefits = [
  {
    icon: <UsersRound size={22} />,
    title: "Professional artists",
    description:
      "Explore artist profiles and specialties to find a fit for your occasion.",
  },
  {
    icon: <Sparkles size={22} />,
    title: "Intricate designs",
    description:
      "Browse detailed bridal patterns, traditional motifs and delicate styles.",
  },
  {
    icon: <Palette size={22} />,
    title: "Customized artwork",
    description:
      "Choose a service and share your design preferences during booking.",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "Quality service",
    description:
      "A clear service selection and booking flow helps you plan your occasion.",
  },
  {
    icon: <Heart size={22} />,
    title: "Customer satisfaction",
    description:
      "We aim to make choosing a design and planning your booking feel thoughtful.",
  },
];

const faqItems = [
  {
    question: "How do I request a booking?",
    answer:
      "Choose a service and package, select a preferred date and time, add your event and contact details, then review and submit your request. The team will contact you to discuss and confirm your appointment.",
  },
  {
    question: "Are the listed prices final?",
    answer:
      "Prices shown are estimates. Final charges may be discussed with the team before your booking is confirmed.",
  },
  {
    question: "Will submitting a booking request collect payment?",
    answer:
      "No. Submitting the form saves a booking request; it does not collect payment or automatically confirm your appointment. The team will contact you.",
  },
  {
    question: "Can I share design preferences?",
    answer:
      "Yes. Use the optional Special instructions field in the booking form to share design preferences or other details for the team to discuss with you.",
  },
];

const customerReviews = [
  {
    name: "Ananya Sharma",
    location: "Buxar",
    review:
      "The bridal mehendi was intricate, elegant and exactly how I had imagined it. The artist was calm, professional and paid attention to every small detail.",
  },
  {
    name: "Priya Singh",
    location: "Ara",
    review:
      "I booked a Rajasthani design for my engagement and loved the final result. The peacock and floral details looked beautiful and lasted really well.",
  },
  {
    name: "Riya Verma",
    location: "Ara",
    review:
      "The team made the booking process simple, and the mehendi for my sister's wedding was done comfortably and on time. Everyone loved their designs.",
  },
  {
    name: "Neha Kumari",
    location: "Jagdishpur",
    review:
      "I chose a minimal design for Karwa Chauth and it was fresh, neat and modern. It was also completed much quicker than I expected.",
  },
  {
    name: "Sakshi Gupta",
    location: "Ara",
    review:
      "Our bridal mehendi artist understood the style we wanted and customized the design beautifully. The whole experience felt warm and well organised.",
  },
  {
    name: "Kavya Mishra",
    location: "Patna",
    review:
      "I got mehendi done for a family celebration, and the detailing was lovely. The design was traditional but still felt special and personal.",
  },
  {
    name: "Shruti Jha",
    location: "Ara",
    review:
      "The artist was patient and arrived before the scheduled time. My bridal mehendi was neat, detailed and finished with a smooth paste application.",
  },
  {
    name: "Aarohi Raj",
    location: "Bihta",
    review:
      "I booked mehendi for a birthday gathering. The designs were simple, pretty and consistent for every guest. Everyone was happy with the result.",
  },
  {
    name: "Mehak Sinha",
    location: "Ara",
    review:
      "I showed one reference picture and the design was adapted nicely to fit my hands. The colour came out rich and the patterns were very elegant.",
  },
  {
    name: "Ishita Pandey",
    location: "Phulwari",
    review:
      "The team handled my sister's engagement booking very well. The designs looked graceful and the artist kept checking that we were comfortable.",
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="overflow-hidden bg-[#fffdf9]">
      {/* HERO SECTION */}
      <section
        aria-labelledby="home-hero-title"
        className="relative isolate overflow-hidden bg-burgundy-900 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero/hero-sec.jpeg')" }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-burgundy-950/95 via-burgundy-950/75 to-burgundy-950/20"
        />
        <div
          aria-hidden="true"
          className="absolute -left-28 -top-28 size-80 rounded-full border border-gold/30"
        />

        <div className="relative mx-auto flex max-w-[1440px] items-center px-5 pb-12 pt-14 sm:px-8 sm:py-16 lg:min-h-[calc(100svh-82px)] lg:px-12 lg:py-16">
          <div className="relative z-10 w-full max-w-2xl">
            <p className="hero-reveal mb-6 inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.24em] text-gold-light sm:text-xs">
              <span className="h-px w-8 bg-gold" />
              Bespoke bridal mehendi
            </p>

            <h1
              id="home-hero-title"
              className="hero-reveal hero-reveal-delay-1 max-w-2xl font-serif text-5xl font-semibold leading-[0.98] tracking-[-0.035em] text-ivory sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              <span className="block">A bridal story,</span>
              <span className="mt-2 block italic font-medium text-gold-light">
                drawn in mehendi.
              </span>
            </h1>

            <p className="hero-reveal hero-reveal-delay-2 mt-6 max-w-lg text-sm leading-7 text-ivory/85 sm:mt-8 sm:text-base sm:leading-8">
              Bespoke bridal mehendi, thoughtfully designed around your story,
              your style and the details that make your celebration yours.
            </p>

            <div className="hero-reveal hero-reveal-delay-3 mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link to="/booking" className="btn btn-gold btn-lg">
                Book Your Appointment
                <ArrowRight size={17} />
              </Link>

              <Link to="/gallery" className="btn btn-outline-light btn-lg">
                Explore Our Designs
              </Link>
            </div>

            <div className="hero-reveal hero-reveal-delay-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-ivory/85 sm:mt-10">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-gold-light" />
                Personalized designs
              </span>
              <span className="hidden h-4 w-px bg-ivory/30 sm:block" />
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-gold-light" />
                Thoughtful booking
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section-cream">
        <div className="container-wide">
          <div className="text-center">
            <p className="eyebrow eyebrow-gold">Our Services</p>
            <h2 className="section-heading section-heading-center">
              Mehendi for every occasion
            </h2>
            <p className="section-copy section-heading-center mt-4">
              Explore the available services and find a design experience for
              your celebration.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service) => {
              return (
                <article
                  key={service.id}
                  className="card-luxury group flex h-full flex-col overflow-hidden"
                >
                  <figure className="relative aspect-[4/3] overflow-hidden bg-beige">
                    <Link
                      to={`/services/${service.id}`}
                      onClick={() => {
                        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                        document.documentElement.scrollTop = 0;
                        document.body.scrollTop = 0;
                      }}
                      className="block h-full"
                      aria-label={`Explore ${service.title}`}
                    >
                      <img
                        src={service.image}
                        alt={service.imageCredit.alt}
                        width={service.imageCredit.width}
                        height={service.imageCredit.height}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <span className="absolute left-4 top-4 rounded-full border border-white/55 bg-ivory/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-burgundy-700 shadow-sm">
                      {service.category}
                    </span>
                    <figcaption className="absolute bottom-2 right-2 rounded bg-burgundy-900/90 px-2 py-1">
                      <GalleryCredit
                        item={service.imageCredit}
                        dark
                        className="text-[8px]"
                      />
                    </figcaption>
                  </figure>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex-1">
                      <h3 className="min-h-14 font-serif text-2xl font-semibold leading-tight text-burgundy-900">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-beige/80 pt-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {service.unit}
                      </p>
                      <p className="mt-1 font-serif text-xl font-semibold text-burgundy-800">
                        {servicePrice.format(service.price)}
                      </p>
                      <Link
                        to={`/services/${service.id}`}
                        className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.13em] text-burgundy-700 transition-colors hover:text-gold-dark"
                      >
                        Explore Service
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
              className="btn btn-outline"
            >
              View All Services
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="section section-ivory scroll-mt-24">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-gold">Our Packages</p>
            <h2 className="section-heading section-heading-center">
              A package for bridal mehendi.
            </h2>
            <p className="section-copy mx-auto mt-4">
              Choose the level of detailing that feels right for your
              celebration. Your estimate is tailored to the mehendi service you
              select.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
            {packages.map((item) => {
              const artwork = packageArtwork[item.id];
              const startingPrice = item.startingPrice;

              return (
                <article
                  key={item.id}
                  className={`card-luxury group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(57,16,25,0.15)] ${
                    item.popular
                      ? "border-gold/70 ring-1 ring-gold/40"
                      : ""
                  }`}
                >
                  <figure className="relative aspect-[5/3] overflow-hidden bg-beige">
                    <img
                      src={artwork.src}
                      alt={artwork.alt}
                      width={artwork.width}
                      height={artwork.height}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-burgundy-950/75 via-transparent to-transparent" />
                    <figcaption className="absolute bottom-3 left-4">
                      <GalleryCredit
                        item={artwork}
                        dark
                        className="text-[8px]"
                      />
                    </figcaption>
                    {item.popular && (
                      <span className="absolute right-4 top-4 rounded-full bg-burgundy-800 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.17em] text-ivory shadow-md">
                        Popular choice
                      </span>
                    )}
                  </figure>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div>
                      <h3 className="font-serif text-3xl font-bold text-burgundy-900">
                        {item.name}
                      </h3>
                      <p className="mt-3 min-h-12 text-sm font-medium leading-6 text-muted">
                        {item.description}
                      </p>
                    </div>

                    <div className="my-6 border-y border-beige/80 py-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        Starting from
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-burgundy-800">
                        {servicePrice.format(startingPrice)}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-cream p-4 text-xs font-semibold text-ink">
                      <p><span className="font-bold">Time:</span> {item.time}</p>
                      <p><span className="font-bold">Team:</span> {item.team}</p>
                      <p className="col-span-2"><span className="font-bold">Booking:</span> {item.bookingAdvance}</p>
                    </div>

                    <div className="flex-1">
                      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        Package includes
                      </p>
                      <ul className="space-y-3">
                        {item.features.map((feature) => (
                          <li
                            key={feature}
                          className="flex items-start gap-3 text-sm font-semibold leading-5 text-ink"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-gold-dark"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`/booking?package=${item.id}`}
                      className={`btn mt-7 w-full ${
                        item.popular ? "btn-primary" : "btn-outline"
                      }`}
                    >
                      Book This Package
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-6 text-muted">
            Starting prices use the lowest-priced service in our catalog. Your
            estimate updates when you choose a service and package in booking.
          </p>
        </div>
      </section>

      {/* INSTAGRAM-STYLE GALLERY */}
      <section
        aria-labelledby="instagram-gallery-title"
        className="section section-cream"
      >
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow eyebrow-gold">Follow along</p>
              <h2 id="instagram-gallery-title" className="section-heading">
                Mehendi moments, up close.
              </h2>
              <p className="section-copy mt-4">
                A few details from our photo gallery. Visit us on Instagram for
                more from The Mehendi House.
              </p>
            </div>
            <a
              href={businessInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline shrink-0"
            >
              <Instagram size={17} />
              Visit Instagram
              <ArrowRight size={16} />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {galleryItems.slice(0, 6).map((item) => (
              <article key={item.id} className="min-w-0">
                <Link
                  to="/gallery"
                  className="group relative block aspect-square overflow-hidden rounded-2xl bg-beige shadow-[0_12px_32px_rgba(57,16,25,0.1)]"
                  aria-label={`View ${item.title} in the gallery`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
                <GalleryCredit item={item} className="mt-2" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section section-ivory">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <figure className="relative mx-auto w-full max-w-[620px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[1.5rem] border border-gold/45"
            />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.25rem] bg-beige shadow-[0_24px_60px_rgba(57,16,25,0.13)]">
              <img
                src="/images/gallery/gallery1.jpeg"
                alt="Intricate mehendi on a bride's hands with traditional wedding bangles"
                className="h-full w-full object-cover object-center"
                width="843"
                height="1264"
                loading="lazy"
                decoding="async"
              />
            </div>
          </figure>

          <div className="max-w-xl lg:py-8">
            <p className="eyebrow eyebrow-gold">About The Mehendi House</p>
            <h2 className="section-heading">
              An art rooted in tradition, made personal.
            </h2>
            <p className="section-copy mt-6">
              Mehendi is part of our traditions, celebrations and memories. Each
              occasion brings its own story, and the designs we choose become
              part of how we remember it.
            </p>
            <p className="section-copy mt-4">
              Explore bridal, engagement and occasion services, then choose a
              style that feels right for your celebration.
            </p>
            <Link to="/about" className="btn btn-outline mt-8">
              Learn More
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section section-ivory">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-gold">The Mehendi House Experience</p>
            <h2 className="section-heading section-heading-center">
              Thoughtful details, at every step.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 items-stretch gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="card-luxury flex h-full flex-col items-center px-3 py-4 text-center sm:px-4 sm:py-6 lg:px-6 lg:py-8"
              >
                <div className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/35 bg-cream text-burgundy-700 sm:size-12 lg:size-14">
                  {benefit.icon}
                </div>
                <h3 className="mt-3 min-h-10 font-serif text-base font-semibold leading-tight text-burgundy-900 sm:mt-4 sm:min-h-14 sm:text-lg lg:text-xl">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[11px] leading-5 text-muted sm:text-sm sm:leading-6">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        aria-labelledby="customer-stories-title"
        className="section section-cream"
      >
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-gold">Customer Stories</p>
            <h2
              id="customer-stories-title"
              className="section-heading section-heading-center"
            >
              Loved at every celebration.
            </h2>
            <p className="section-copy mx-auto mt-4">
              A few words from customers who trusted us with their special occasions.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {customerReviews.map((customer) => (
              <article
                key={customer.name}
                className="card-luxury flex h-full flex-col p-3 sm:p-4 lg:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="grid size-8 shrink-0 place-items-center rounded-full bg-burgundy-800 font-serif text-base font-semibold text-ivory sm:size-9">
                    {customer.name.charAt(0)}
                  </div>
                  <p
                    aria-label="5 out of 5 stars"
                    className="text-xs tracking-[0.06em] text-gold-dark sm:text-sm"
                  >
                    ★★★★★
                  </p>
                </div>
                <blockquote className="mt-3 flex-1 text-xs leading-5 text-muted sm:mt-4 sm:text-sm sm:leading-6">
                  “{customer.review}”
                </blockquote>
                <div className="mt-3 border-t border-beige/80 pt-3 sm:mt-4 sm:pt-4">
                  <p className="font-serif text-base font-semibold text-burgundy-900 sm:text-lg">
                    {customer.name}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-gold-dark">
                    {customer.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="home-faq-title"
        className="section section-ivory"
      >
        <div className="container-narrow">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-gold">A little clarity</p>
            <h2
              id="home-faq-title"
              className="section-heading section-heading-center"
            >
              Frequently asked questions.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-beige/80 border-y border-beige/80">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;
              const questionId = `home-faq-question-${index}`;
              const answerId = `home-faq-answer-${index}`;

              return (
                <article key={item.question} className="py-1">
                  <h3>
                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left font-serif text-lg font-semibold text-burgundy-900 transition-colors hover:text-burgundy-700 sm:text-xl"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        size={20}
                        className={`shrink-0 text-gold-dark transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pb-5 pr-10 text-sm leading-7 text-muted sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section section-burgundy relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-28 size-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-36 -left-24 size-96 rounded-full border border-gold/20"
        />

        <div className="container-wide relative z-10 text-center">
          <p className="eyebrow eyebrow-gold">Let’s make it memorable</p>
          <h2 className="section-heading section-heading-center max-w-4xl">
            Your beautiful celebration begins here.
          </h2>
          <p className="section-copy mx-auto mt-5 max-w-2xl">
            Tell us about your occasion and explore a mehendi experience
            designed around your celebration.
          </p>
          <Link
            to="/booking"
            className="btn btn-lg mt-9 border border-gold-light bg-ivory text-burgundy-900 hover:bg-gold-light"
          >
            Book Now
            <ChevronRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
