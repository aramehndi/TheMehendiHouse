import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Facebook,
  Flower2,
  Heart,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { services } from "../../data/services";
import { businessInfo } from "../../data/business";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Our Story", to: "/about" },
  { label: "Our Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Packages", to: "/#packages" },
  { label: "Contact", to: "/contact" },
  { label: "Book Your Date", to: "/booking" },
];

export default function Footer() {
  return (
    <footer className="bg-burgundy-900 text-ivory">
      <div className="container-wide grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.15fr_1fr] lg:gap-12 lg:py-16">
        <div>
          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="grid size-11 place-items-center rounded-full border border-gold/45 bg-white/5 text-gold-light transition-colors group-hover:bg-white/10">
              <Flower2 size={23} strokeWidth={1.5} />
            </span>
            <span>
              <span className="block font-serif text-2xl font-semibold tracking-tight">
                {businessInfo.name}
              </span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                {businessInfo.tagline}
              </span>
            </span>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-7 text-ivory/85">
            {businessInfo.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={businessInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with The Mehendi House on WhatsApp"
              className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-burgundy-900"
            >
              <MessageCircle size={17} />
            </a>
            <a
              href={`mailto:${businessInfo.email}`}
              aria-label="Email The Mehendi House"
              className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-burgundy-900"
            >
              <Mail size={17} />
            </a>
            <a
              href={businessInfo.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit The Mehendi House on Facebook"
              className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-burgundy-900"
            >
              <Facebook size={17} />
            </a>
            <a
              href={businessInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit The Mehendi House on Instagram"
              className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-burgundy-900"
            >
              <Instagram size={17} />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-serif text-xl text-gold-light">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm text-ivory/85">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="transition-colors hover:text-gold-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Mehendi services">
          <h2 className="font-serif text-xl text-gold-light">Services</h2>
          <ul className="mt-5 space-y-3 text-sm text-ivory/85">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  to={`/services/${service.id}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <h2 className="font-serif text-xl text-gold-light">Get in touch</h2>
          <ul className="mt-5 space-y-4 text-sm text-ivory/85">
            <li className="flex items-start gap-3">
              <MapPin
                aria-hidden="true"
                size={17}
                className="mt-0.5 shrink-0 text-gold-light"
              />
              <span>{businessInfo.address}</span>
            </li>
            <li>
              <a
                href={businessInfo.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-gold-light"
              >
                <Phone
                  aria-hidden="true"
                  size={17}
                  className="shrink-0 text-gold-light"
                />
                {businessInfo.phone}
              </a>
            </li>
            <li>
              <a
                href={businessInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-gold-light"
              >
                <MessageCircle
                  aria-hidden="true"
                  size={17}
                  className="shrink-0 text-gold-light"
                />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${businessInfo.email}`}
                className="flex items-start gap-3 break-all transition-colors hover:text-gold-light"
              >
                <Mail
                  aria-hidden="true"
                  size={17}
                  className="mt-0.5 shrink-0 text-gold-light"
                />
                {businessInfo.email}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-ivory/20">
        <div className="container-wide flex flex-col gap-3 py-5 text-xs text-ivory/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {businessInfo.name}. All rights
            reserved.
          </p>

          <p className="flex items-center gap-2">
            Crafted with
            <Heart
              aria-label="love"
              size={13}
              className="text-gold-light"
              fill="currentColor"
            />
            for beautiful celebrations
            <ArrowUpRight aria-hidden="true" size={13} />
          </p>
        </div>
      </div>
    </footer>
  );
}
