import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  ArrowUpRight,
  Heart,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-0 bg-[#39251f] text-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-4 lg:px-16">
        {/* BRAND */}
        <div className="lg:col-span-2">
          <Link to="/" className="inline-block">
            <h2 className="font-serif text-4xl font-semibold">
              MehendiHouse<span className="text-[#c49b70]">.</span>
            </h2>
          </Link>

          <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-[#d5b99b]">
            The art of celebration
          </p>

          <p className="mt-6 max-w-md text-sm leading-8 text-white/65">
            Celebrating traditions through beautiful mehendi art. Discover
            elegant designs and create unforgettable memories with MehendiHouse.
          </p>

          <div className="mt-7 flex gap-3">
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid size-10 place-items-center rounded-full border border-white/20 transition hover:border-[#c49b70] hover:bg-[#c49b70]"
            >
              <Instagram size={17} />
            </a>

            <a
              href="https://www.instagram.com/the_mehendihouse01?knvt=MXJ0eHZnZGZiZWx1cQ=="
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid size-10 place-items-center rounded-full border border-white/20 transition hover:border-[#c49b70] hover:bg-[#c49b70]"
            >
              <Facebook size={17} />
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-serif text-xl text-[#e7c7a5]">Explore</h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-white/65">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <Link to="/about" className="transition hover:text-white">
              Our Story
            </Link>
            <Link to="/services" className="transition hover:text-white">
              Our Services
            </Link>
            <Link to="/gallery" className="transition hover:text-white">
              Gallery
            </Link>
            <Link to="/booking" className="transition hover:text-white">
              Book Your Date
            </Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-serif text-xl text-[#e7c7a5]">Get in Touch</h3>

          <div className="mt-6 flex flex-col gap-5 text-sm text-white/65">
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-1 shrink-0 text-[#c49b70]" />
              <span>Patna, Bihar, India</span>
            </div>

            <a
              href="tel:+917654012993"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <Phone size={17} className="text-[#c49b70]" />
              +91 7654012993
            </a>

            <a
              href="mailto:rajrishabh629@gmail.com"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <Mail size={17} className="text-[#c49b70]" />
              rajrishabh629@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-6 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <p>© {new Date().getFullYear()} MehendiHouse. All rights reserved.</p>

          <p className="flex items-center gap-2">
            Crafted with{" "}
            <Heart size={13} className="text-[#c49b70]" fill="currentColor" />
            for beautiful celebrations
            <ArrowUpRight size={13} />
          </p>
        </div>
      </div>
    </footer>
  );
}
