import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Heart,
  UserRound,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Artists", to: "/artists" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const navClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? "text-brand-600" : "text-ink hover:text-brand-600"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="container-page flex h-18 items-center justify-between gap-6">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <div className="display-font text-2xl font-bold tracking-tight text-brand-700">
            MehandiHouse
          </div>
          <div className="-mt-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-muted">
            Beautiful moments
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700"
            aria-label="Favorites"
          >
            <Heart size={18} />
          </button>
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                title={`Account: ${user.name}`}
                className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700"
                aria-label="Customer dashboard"
              >
                <LayoutDashboard size={18} />
              </Link>
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                  navigate("/", { replace: true });
                }}
                title="Sign out"
                className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700"
                aria-label="Sign out"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700"
              aria-label="Sign in"
            >
              <UserRound size={18} />
            </Link>
          )}
          <Link
            to="/booking"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            Book Now
          </Link>
        </div>

        <button
          className="grid size-10 place-items-center rounded-full border border-black/10 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium ${
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-ink hover:bg-brand-50"
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-brand-700"
                >
                  My dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                    navigate("/", { replace: true });
                  }}
                  className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-muted"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-brand-700"
              >
                Sign in / Register
              </Link>
            )}
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
