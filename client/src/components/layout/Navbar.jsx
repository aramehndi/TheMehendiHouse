import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services", dropdown: true },
  { label: "Gallery", to: "/gallery" },
  { label: "Packages", to: "/#packages" },
  { label: "Contact", to: "/contact" },
];

const serviceLinks = [
  ["Bridal Mehendi", "/services/bridal-mehendi"],
  ["Engagement Mehendi", "/services/engagement-mehendi"],
  ["Festival Mehendi", "/services/festival-mehendi"],
  ["Guest Mehendi", "/services/wedding-guest"],
  ["Rajasthani Mehendi", "/services/rajasthani-mehendi"],
  ["Minimal Mehendi", "/services/minimal-mehendi"],
  ["Baby Shower Mehendi", "/services/baby-shower"],
  ["Party & Custom Mehendi", "/services/party-festival"],
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    setOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        setMobileServicesOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.pathname, location.hash]);

  const navClass = (isActive) =>
    `group relative inline-flex items-center gap-1 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-200 xl:text-xs ${
      isActive ? "text-burgundy-700" : "text-ink/75 hover:text-burgundy-700"
    }`;

  const navLinkClass = (link, isActive) => {
    const active =
      link.to === "/#packages"
        ? location.pathname === "/" && location.hash === "#packages"
        : isActive;
    return navClass(active);
  };

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/", { replace: true });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-ivory/95 shadow-[0_4px_24px_rgba(57,16,25,0.05)] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-[82px] sm:px-7 lg:px-10 xl:px-12">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label="The Mehendi House home"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-gold/45 bg-cream px-1 transition duration-300 group-hover:border-gold group-hover:bg-sand">
            <img
              src="/images/home/nav-logo.jpeg"
              alt=""
              width="1024"
              height="1024"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="leading-none">
            <span className="block font-serif text-[19px] font-semibold tracking-[-0.035em] text-burgundy-800 sm:text-[22px]">
              The Mehendi House
            </span>
            <span className="mt-1.5 block text-[8px] font-semibold uppercase tracking-[0.25em] text-gold-dark sm:text-[9px]">
              The art of celebration
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-3 lg:flex xl:gap-7"
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <div key={link.to} className="group relative">
              <NavLink
                to={link.to}
                end={link.to === "/" || link.to === "/#packages"}
                className={({ isActive }) => navLinkClass(link, isActive)}
              >
                {({ isActive }) => {
                  const active =
                    link.to === "/#packages"
                      ? location.pathname === "/" &&
                        location.hash === "#packages"
                      : isActive;

                  return (
                    <>
                      <span>{link.label}</span>
                      {link.dropdown && (
                        <ChevronDown
                          size={14}
                          className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                        />
                      )}
                      <span
                        className={`absolute inset-x-0 -bottom-1 h-px origin-left bg-gold transition-transform duration-200 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </>
                  );
                }}
              </NavLink>

              {link.dropdown && (
                <div className="invisible absolute left-0 top-full z-50 w-60 translate-y-2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="max-h-[340px] overflow-y-auto overscroll-contain rounded-lg border border-gold/25 bg-ivory p-2 shadow-[0_18px_45px_rgba(57,16,25,0.14)]">
                    {serviceLinks.map(([label, to]) => (
                      <Link
                        key={to}
                        to={to}
                        className="block rounded-md px-4 py-3 text-sm font-medium text-ink/75 transition-colors duration-200 hover:bg-cream hover:text-burgundy-700 focus-visible:bg-cream focus-visible:text-burgundy-700 focus-visible:outline-none"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <AccountActions
            isAuthenticated={isAuthenticated}
            user={user}
            onLogout={handleLogout}
          />
          <Link
            to="/booking"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-burgundy-700 px-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ivory shadow-[0_8px_22px_rgba(80,25,37,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-burgundy-800 hover:shadow-[0_12px_28px_rgba(57,16,25,0.24)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:px-6 xl:text-[11px]"
          >
            Book Now
          </Link>
        </div>

        <button
          type="button"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/35 bg-cream text-burgundy-800 transition-colors duration-200 hover:border-gold hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            className="mx-auto max-h-[calc(100dvh-4.75rem)] max-w-[1440px] overflow-y-auto border-t border-gold/20 bg-ivory px-5 pb-6 pt-3 shadow-[0_18px_35px_rgba(57,16,25,0.12)] sm:px-8"
            aria-label="Mobile navigation"
          >
            {links.map((link) => (
              <div key={link.to} className="border-b border-beige/80">
                <div className="flex items-center">
                  <NavLink
                    to={link.to}
                    end={link.to === "/" || link.to === "/#packages"}
                    className={({ isActive }) => {
                      const active =
                        link.to === "/#packages"
                          ? location.pathname === "/" &&
                            location.hash === "#packages"
                          : isActive;
                      return `flex min-h-12 flex-1 items-center px-2 text-sm font-semibold tracking-wide transition-colors ${
                        active
                          ? "text-burgundy-700"
                          : "text-ink/80 hover:text-burgundy-700"
                      }`;
                    }}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>

                  {link.dropdown && (
                    <button
                      type="button"
                      className="grid size-10 place-items-center rounded-full text-burgundy-700 transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                      onClick={() =>
                        setMobileServicesOpen((value) => !value)
                      }
                      aria-label={
                        mobileServicesOpen
                          ? "Hide service links"
                          : "Show service links"
                      }
                      aria-expanded={mobileServicesOpen}
                    >
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {link.dropdown && (
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ${
                      mobileServicesOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                    aria-hidden={!mobileServicesOpen}
                    inert={!mobileServicesOpen}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="mb-3 ml-3 border-l border-gold/45 pl-4">
                        {serviceLinks.map(([label, to]) => (
                          <Link
                            key={to}
                            to={to}
                            onClick={() => setOpen(false)}
                            className="block py-2.5 text-sm text-muted transition-colors hover:text-burgundy-700 focus-visible:text-burgundy-700 focus-visible:outline-none"
                          >
                            {label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="flex items-center justify-between gap-4 border-b border-beige/80 px-2 py-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700"
                  >
                    <LayoutDashboard size={17} />
                    My Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-muted"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700"
                >
                  <UserRound size={17} />
                  Sign In / Register
                </Link>
              )}
            </div>

            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-burgundy-700 px-6 text-xs font-extrabold uppercase tracking-[0.16em] text-ivory shadow-[0_8px_22px_rgba(80,25,37,0.18)] transition-colors hover:bg-burgundy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Book Now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

function AccountActions({ isAuthenticated, user, onLogout }) {
  return isAuthenticated ? (
    <>
      <Link
        to="/dashboard"
        title={`Account: ${user?.name || "Customer"}`}
        className="grid size-9 place-items-center rounded-full text-burgundy-700 transition-colors hover:bg-cream hover:text-burgundy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        aria-label="Customer dashboard"
      >
        <LayoutDashboard size={18} />
      </Link>
      <button
        type="button"
        onClick={onLogout}
        title="Sign out"
        className="grid size-9 place-items-center rounded-full text-burgundy-700 transition-colors hover:bg-cream hover:text-burgundy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        aria-label="Sign out"
      >
        <LogOut size={18} />
      </button>
    </>
  ) : (
    <Link
      to="/login"
      className="grid size-9 place-items-center rounded-full text-burgundy-700 transition-colors hover:bg-cream hover:text-burgundy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      aria-label="Sign in"
    >
      <UserRound size={19} />
    </Link>
  );
}
