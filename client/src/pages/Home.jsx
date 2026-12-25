import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Bridal Mehendi",
    description:
      "Intricate bridal designs created to make your wedding memories unforgettable.",
    image: "/images/services/bridal.jpg",
  },
  {
    title: "Engagement Mehendi",
    description:
      "Beautiful and elegant designs for your engagement and special occasions.",
    image: "/images/services/engagement.jpg",
  },
  {
    title: "Arabic Mehendi",
    description: "Graceful flowing patterns with beautiful floral details.",
    image: "/images/services/arabic.jpg",
  },
  {
    title: "Guest Mehendi",
    description:
      "Lovely mehendi designs for friends, family and wedding guests.",
    image: "/images/services/guest.jpg",
  },
];

const packages = [
  {
    name: "Classic",
    description: "Elegant designs for beautiful celebrations.",
    image: "/images/packages/classic.jpg",
    features: [
      "Traditional mehendi designs",
      "Front and back hand coverage",
      "Personalized design selection",
    ],
    link: "/booking",
  },
  {
    name: "Signature",
    description: "Detailed designs with a touch of luxury.",
    image: "/images/packages/signature.jpg",
    features: [
      "Detailed bridal-inspired patterns",
      "Extended hand coverage",
      "Customized design consultation",
    ],
    featured: true,
    link: "/booking",
  },
  {
    name: "Royal",
    description: "An elaborate experience for your special day.",
    image: "/images/packages/royal.jpg",
    features: [
      "Premium detailed designs",
      "Extensive hand and feet coverage",
      "Personalized bridal experience",
    ],
    link: "/booking",
  },
];

const gallery = [
  "/images/gallery/design-1.jpg",
  "/images/gallery/design-2.jpg",
  "/images/gallery/design-3.jpg",
  "/images/gallery/design-4.jpg",
];

const benefits = [
  {
    icon: <Sparkles size={23} />,
    title: "Beautiful detailing",
    description:
      "Carefully designed patterns with attention to every little detail.",
  },
  {
    icon: <Leaf size={23} />,
    title: "Quality mehendi",
    description:
      "We focus on quality materials and a comfortable application experience.",
  },
  {
    icon: <ShieldCheck size={23} />,
    title: "Easy booking",
    description:
      "A simple and transparent booking process for your convenience.",
  },
  {
    icon: <Heart size={23} />,
    title: "Made with care",
    description:
      "Every design is created with love for your most memorable occasions.",
  },
];

const testimonials = [
  {
    name: "Happy Bride",
    location: "Patna",
    review:
      "The designs were beautiful and exactly what I wanted for my special day. I absolutely loved the detailing.",
    rating: 5,
  },
  {
    name: "Wedding Customer",
    location: "Patna",
    review:
      "The booking experience was smooth, and the mehendi design looked wonderful. Highly recommended.",
    rating: 5,
  },
  {
    name: "Happy Customer",
    location: "Bihar",
    review:
      "Beautiful work, professional service and lovely designs. I had a great experience.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#fffdf9]">
      {/* HERO SECTION */}
      <section className="relative bg-[#f8f0e8]">
        <div className="mx-auto grid min-h-[650px] max-w-[1440px] items-center lg:grid-cols-2">
          <div className="relative z-10 px-6 py-16 sm:px-12 lg:py-24 xl:px-20">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#b99a70]/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#87633f]">
              <Sparkles size={14} />
              The art of beautiful celebrations
            </div>

            <h1 className="max-w-2xl font-serif text-5xl leading-[1.12] text-[#39251e] sm:text-6xl xl:text-7xl">
              Every bride deserves
              <span className="block italic text-[#a16b4d]">
                a beautiful story
              </span>
              in mehendi.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#76665e]">
              Celebrate your special moments with timeless mehendi designs. From
              intricate bridal patterns to elegant occasion designs, let us make
              your celebrations more beautiful.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-3 bg-[#743d31] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#522b23]"
              >
                Book Your Mehendi
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 border border-[#9d7a60]/50 px-7 py-4 text-sm font-semibold text-[#624538] transition hover:bg-white"
              >
                Explore Designs
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-[#77665d]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#99704c]" />
                Personalized designs
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#99704c]" />
                Easy booking
              </span>
            </div>
          </div>

          <div className="relative h-[440px] lg:h-full lg:min-h-[650px]">
            <img
              src="/images/hero/bridal-hero.jpg"
              alt="Beautiful Indian bridal mehendi design"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#f8f0e8]/20 to-transparent" />

            <div className="absolute bottom-8 left-6 bg-[#fffdf9]/95 p-5 shadow-xl sm:bottom-12 sm:left-10">
              <p className="font-serif text-xl text-[#50352a]">
                Art that tells your story
              </p>
              <p className="mt-1 text-xs tracking-wider text-[#98775f]">
                MADE FOR YOUR SPECIAL MOMENTS
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 text-center sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
          Welcome to MehendiHouse
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-[#39251e] sm:text-5xl">
          Where tradition meets
          <span className="italic text-[#a16b4d]"> timeless beauty.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#786a62]">
          Mehendi is more than an art. It is a part of our traditions,
          celebrations and memories. At MehendiHouse, we bring together
          beautiful designs and thoughtful service to make every occasion
          special.
        </p>

        <Link
          to="/about"
          className="mt-7 inline-flex items-center gap-2 border-b border-[#a16b4d] pb-1 text-sm font-semibold text-[#80513b]"
        >
          Discover Our Story
          <ArrowRight size={15} />
        </Link>
      </section>

      {/* SERVICES */}
      <section className="bg-[#f8f3ed] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
              Our Services
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#39251e] sm:text-5xl">
              Beautiful designs for every occasion
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#786a62]">
              Explore our range of mehendi services, thoughtfully created for
              your celebrations.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                to="/services"
                key={service.title}
                className="group bg-[#fffdf9]"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="px-5 py-6">
                  <h3 className="font-serif text-2xl text-[#493127]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-[#81736b]">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#95694d]">
                    Explore service
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 border border-[#89634e] px-7 py-3 text-sm font-semibold text-[#704936] transition hover:bg-[#704936] hover:text-white"
            >
              View All Services
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
              Our Packages
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#39251e] sm:text-5xl">
              A package for your special day
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#786a62]">
              Choose an experience that matches your celebration and preferred
              mehendi style.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {packages.map((item) => (
              <article
                key={item.name}
                className={`relative border ${
                  item.featured
                    ? "border-[#a47b56] bg-[#faf3eb]"
                    : "border-[#e9dfd5] bg-white"
                }`}
              >
                {item.featured && (
                  <div className="absolute right-4 top-4 z-10 bg-[#80513b] px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-white">
                    Popular Choice
                  </div>
                )}

                <div className="aspect-[5/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.name} mehendi package`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="p-7">
                  <h3 className="font-serif text-3xl text-[#493127]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#81736b]">
                    {item.description}
                  </p>

                  <div className="my-6 h-px bg-[#e8ddd2]" />

                  <div className="space-y-4">
                    {item.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#65564e]"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-[#98704f]"
                        />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link
                    to={item.link}
                    className="mt-8 flex items-center justify-center gap-2 border border-[#80513b] px-5 py-3 text-sm font-semibold text-[#80513b] transition hover:bg-[#80513b] hover:text-white"
                  >
                    Choose Package
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-[#f8f3ed] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
                Our Gallery
              </p>
              <h2 className="mt-4 font-serif text-4xl text-[#39251e] sm:text-5xl">
                Art worth remembering
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#786a62]">
                Take a look at beautiful mehendi inspirations for your next
                celebration.
              </p>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#80513b]"
            >
              View Gallery
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {gallery.map((image, index) => (
              <Link
                to="/gallery"
                key={image}
                className={`group overflow-hidden ${
                  index === 1 ? "md:mt-10" : ""
                }`}
              >
                <img
                  src={image}
                  alt={`Mehendi design inspiration ${index + 1}`}
                  className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
              The MehendiHouse Experience
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#39251e] sm:text-5xl">
              Why choose MehendiHouse?
            </h2>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto grid size-16 place-items-center rounded-full bg-[#f5e9dc] text-[#95694d]">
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

      {/* TESTIMONIALS */}
      <section className="bg-[#f8f3ed] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a17b59]">
              Customer Stories
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#39251e] sm:text-5xl">
              Words from our customers
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="border border-[#eadfd4] bg-[#fffdf9] p-7"
              >
                <div className="flex gap-1 text-[#b18a5f]">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>

                <p className="mt-5 font-serif text-xl leading-8 text-[#50372b]">
                  “{item.review}”
                </p>

                <div className="mt-7 border-t border-[#eadfd4] pt-5">
                  <p className="text-sm font-semibold text-[#493127]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-[#8b7a70]">{item.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-20 sm:py-24">
        <div className="relative mx-auto max-w-[1180px] overflow-hidden bg-[#60382e] px-7 py-16 text-center text-white sm:px-16 sm:py-20">
          <div className="absolute -right-20 -top-24 size-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 size-80 rounded-full border border-white/10" />

          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e8c9a7]">
              Let's make it memorable
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
              Your beautiful celebration begins here.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75">
              Tell us about your occasion and let us help you find the perfect
              mehendi experience.
            </p>

            <Link
              to="/booking"
              className="mt-9 inline-flex items-center gap-3 bg-[#f5e9dc] px-8 py-4 text-sm font-semibold text-[#60382e] transition hover:bg-white"
            >
              Book Your Date
              <ChevronRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
