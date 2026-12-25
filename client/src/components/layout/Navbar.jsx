import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  UserRound,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const links = [
  { label: "Home", to: "/" },
  { label: "Our Story", to: "/about" },
  { label: "Services", to: "/services", dropdown: true },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const navClass = ({ isActive }) =>
    `text-[13px] font-medium tracking-wide transition-colors ${
      isActive ? "text-[#8b5140]" : "text-[#55443b] hover:text-[#8b5140]"
    }`;

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/", { replace: true });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9dfd4] bg-[#fffdf9]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* LOGO */}
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <div className="font-serif text-[27px] font-semibold tracking-tight text-[#60382e]">
            MehendiHouse<span className="text-[#b18a5f]">.</span>
          </div>
          <div className="mt-[-3px] text-[8px] font-medium uppercase tracking-[0.34em] text-[#9b7b64]">
            The art of celebration
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <div key={link.to} className="group relative">
              <NavLink to={link.to} className={navClass}>
                <span className="inline-flex items-center gap-1">
                  {link.label}
                  {link.dropdown && <ChevronDown size={13} />}
                </span>
              </NavLink>

              {link.dropdown && (
                <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 pt-5 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="border border-[#eee2d6] bg-[#fffdf9] p-3 shadow-xl">
                    {[
                      ["All Services", "/services"],
                      ["Bridal Mehendi", "/services/bridal-mehendi"],
                      ["Engagement", "/services/engagement-mehendi"],
                      ["Arabic Mehendi", "/services/arabic-mehendi"],
                    ].map(([label, to]) => (
                      <Link
                        key={label}
                        to={to}
                        className="block px-3 py-3 text-sm text-[#665247] transition hover:bg-[#f8f0e8] hover:text-[#8b5140]"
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

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-5 sm:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                title={`Account: ${user?.name || "Customer"}`}
                className="text-[#654a3d] transition hover:text-[#a16b4d]"
                aria-label="Customer dashboard"
              >
                <LayoutDashboard size={20} />
              </Link>

              <button
                onClick={handleLogout}
                title="Sign out"
                className="text-[#654a3d] transition hover:text-[#a16b4d]"
                aria-label="Sign out"
              >
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-[#654a3d] transition hover:text-[#a16b4d]"
              aria-label="Sign in"
            >
              <UserRound size={20} />
            </Link>
          )}

          <Link
            to="/booking"
            className="bg-[#743d31] px-7 py-3 text-[12px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#522b23]"
          >
            Book Your Date
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="grid size-10 place-items-center text-[#60382e] lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {open && (
        <div className="border-t border-[#e9dfd4] bg-[#fffdf9] lg:hidden">
          <nav className="mx-auto flex max-w-[1440px] flex-col px-5 py-4 sm:px-8">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `border-b border-[#eee5dc] px-3 py-4 text-sm font-medium ${
                    isActive ? "text-[#8b5140]" : "text-[#55443b]"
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
                  className="border-b border-[#eee5dc] px-3 py-4 text-sm font-medium text-[#654a3d]"
                >
                  My Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="px-3 py-4 text-left text-sm font-medium text-[#654a3d]"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="border-b border-[#eee5dc] px-3 py-4 text-sm font-medium text-[#654a3d]"
              >
                Sign In / Register
              </Link>
            )}

            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="mt-4 bg-[#743d31] px-5 py-4 text-center text-sm font-semibold text-white"
            >
              Book Your Date
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
