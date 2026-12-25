import { ArrowRight, Flower2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import GalleryCredit from "../components/gallery/GalleryCredit";
import { businessInfo } from "../data/business";
import { galleryItems } from "../data/gallery";
import { services } from "../data/services";

const storyImage = galleryItems[3];

export default function About() {
  return (
    <div>
      <section className="section section-ivory">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <figure className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/45 sm:-inset-4" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-beige">
              <img
                src={storyImage.src}
                alt={storyImage.alt}
                width={storyImage.width}
                height={storyImage.height}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-gold/25 bg-ivory p-4 shadow-md sm:right-8">
              <span className="grid size-11 place-items-center rounded-full bg-cream text-burgundy-700">
                <Flower2 size={22} />
              </span>
              <span>
                <span className="block font-serif text-lg font-semibold text-burgundy-900">
                  {businessInfo.name}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                  {businessInfo.tagline}
                </span>
              </span>
            </div>
            <GalleryCredit item={storyImage} className="mt-7" />
          </figure>

          <div className="pt-4 lg:py-8">
            <p className="eyebrow eyebrow-gold inline-flex items-center gap-2">
              <Sparkles size={15} />
              Our story
            </p>
            <h1 className="section-heading mt-4">
              Celebrating traditions through mehendi art.
            </h1>
            <p className="section-copy mt-6">
              {businessInfo.description}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
              Explore the service catalog, compare package options and share
              your celebration details through the existing booking flow.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/services" className="btn btn-primary">
                Explore services
                <ArrowRight size={16} />
              </Link>
              <Link to="/booking" className="btn btn-outline">
                Plan a booking
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-gold">Explore the collection</p>
            <h2 className="section-heading section-heading-center">
              Find a style for your celebration.
            </h2>
            <p className="section-copy mx-auto mt-4">
              Browse the services currently available through The Mehendi
              House.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="card-luxury group flex items-center justify-between gap-4 p-5"
              >
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-gold-dark">
                    {service.category}
                  </span>
                  <span className="mt-1 block font-serif text-xl font-semibold text-burgundy-900">
                    {service.title}
                  </span>
                </span>
                <ArrowRight
                  size={17}
                  className="shrink-0 text-burgundy-700 transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
