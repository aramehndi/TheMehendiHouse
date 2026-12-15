import { Link } from "react-router-dom";
import { Instagram, Facebook, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#241b19] text-white">
      <div className="container-page grid gap-12 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="display-font text-3xl font-bold">MehandiHouse</div>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
            Discover beautiful mehndi artists, choose your perfect package,
            check availability and book your special day with confidence.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href="#"
              className="grid size-10 place-items-center rounded-full border border-white/10 hover:bg-white/10"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="grid size-10 place-items-center rounded-full border border-white/10 hover:bg-white/10"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <Link to="/artists" className="hover:text-white">
              Mehndi Artists
            </Link>
            <Link to="/gallery" className="hover:text-white">
              Gallery
            </Link>
            <Link to="/about" className="hover:text-white">
              About Us
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Need help?</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <Link to="/contact" className="hover:text-white">
              Contact Us
            </Link>
            <a
              href="mailto:hello@mehandihouse.com"
              className="hover:text-white"
            >
              hello@mehandihouse.com
            </a>
            <a href="tel:+919999999999" className="hover:text-white">
              +91 99999 99999
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 MehandiHouse. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Made for beautiful celebrations <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </footer>
  );
}
