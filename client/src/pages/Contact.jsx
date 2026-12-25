import {
  ArrowRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import { businessInfo } from "../data/business";

const contactMethods = [
  {
    title: "Call",
    value: businessInfo.phone,
    href: businessInfo.phoneHref,
    icon: Phone,
  },
  {
    title: "WhatsApp",
    value: "Message us on WhatsApp",
    href: businessInfo.whatsappHref,
    icon: MessageCircle,
    external: true,
  },
  {
    title: "Email",
    value: businessInfo.email,
    href: `mailto:${businessInfo.email}`,
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <div>
      <section className="section section-cream overflow-hidden">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <header className="mx-auto max-w-2xl lg:mx-0">
            <p className="eyebrow eyebrow-gold">Get in touch</p>
            <h1 className="section-heading">
              Let’s make your celebration unforgettable.
            </h1>
            <p className="section-copy mt-5">
              Tell us what you’re celebrating. We’d love to hear about your
              plans and help you take the next step toward your mehendi
              experience.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/booking" className="btn btn-primary btn-lg">
                Start a booking request
                <ArrowRight size={17} />
              </Link>
              <a
                href={businessInfo.phoneHref}
                className="inline-flex min-h-12 items-center gap-2 px-2 text-sm font-bold text-burgundy-800 transition-colors hover:text-gold-dark"
              >
                <Phone size={16} />
                Call us
              </a>
            </div>
          </header>

          <figure className="relative mx-auto w-full max-w-2xl lg:mr-0">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[1.75rem] border border-gold/45 sm:-inset-4"
            />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] bg-beige shadow-[0_28px_70px_rgba(38,16,22,0.18)]">
              <img
                src="/images/hero/bridal-mehndi.jpg"
                alt="Bride's hands adorned with detailed traditional mehendi"
                width="1600"
                height="1063"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-burgundy-900/55 via-transparent to-transparent"
              />
              <figcaption className="absolute bottom-3 right-3 max-w-[calc(100%-1.5rem)] rounded-lg border border-white/20 bg-burgundy-900/90 px-3 py-2 text-[10px] text-ivory backdrop-blur sm:bottom-4 sm:right-4">
                Photo{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Bridal_Mehndi.JPG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-gold/70 underline-offset-2 hover:text-gold-light"
                >
                  Iramuthusamy
                </a>{" "}
                ·{" "}
                <a
                  href="https://creativecommons.org/licenses/by-sa/3.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-gold/70 underline-offset-2 hover:text-gold-light"
                >
                  CC BY-SA 3.0
                </a>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <article className="card-luxury flex flex-col justify-between p-7 sm:p-9">
            <div>
              <div className="grid size-14 place-items-center rounded-full border border-gold/35 bg-cream text-burgundy-700">
                <MapPin size={23} />
              </div>
              <p className="eyebrow eyebrow-gold mt-6">Find us</p>
              <h2 className="font-serif text-3xl font-semibold text-burgundy-900">
                Based in Patna
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                {businessInfo.address}
              </p>
            </div>
            <a
              href={businessInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-burgundy-700 transition-colors hover:text-gold-dark"
            >
              <Instagram size={17} />
              Follow on Instagram
              <ArrowRight size={15} />
            </a>
          </article>

          <div>
            <header className="mb-6">
              <p className="eyebrow eyebrow-gold">We’re here to help</p>
              <h2 className="font-serif text-3xl font-semibold text-burgundy-900 sm:text-4xl">
                Reach our team
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                Choose the way that works best for you, or use the booking form
                to share your event and service preferences.
              </p>
            </header>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {contactMethods.map((method) => {
                const Icon = method.icon;

                return (
                  <a
                    key={method.title}
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                    className="card-luxury group flex min-h-48 flex-col justify-between p-6"
                  >
                    <span className="grid size-12 place-items-center rounded-full border border-gold/35 bg-cream text-burgundy-700 transition-colors group-hover:bg-burgundy-800 group-hover:text-ivory">
                      <Icon size={21} />
                    </span>
                    <span className="mt-7 block min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                        {method.title}
                      </span>
                      <span className="mt-1 block break-words font-serif text-lg font-semibold text-burgundy-900">
                        {method.value}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-gold/30 bg-cream/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                  Booking enquiries
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-burgundy-900">
                  Have an event in mind?
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Share your service, schedule, location and contact details.
                </p>
              </div>
              <Link
                to="/booking"
                className="btn btn-primary btn-sm shrink-0 self-start sm:self-center"
              >
                Go to booking
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
