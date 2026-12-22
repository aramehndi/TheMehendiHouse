import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const menuItems = [
  { name: "Overview", path: "/admin", icon: "▦", end: true },
  { name: "Bookings", path: "/admin/bookings", icon: "▣" },
  { name: "Customers", path: "/admin/customers", icon: "♙" },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <div className="min-h-screen bg-stone-100 md:flex">
      {/* Sidebar */}
      <aside className="w-full bg-stone-950 text-white md:min-h-screen md:w-64 md:shrink-0">
        <div className="border-b border-white/10 px-6 py-6">
          <h1 className="text-2xl font-semibold tracking-wide">MehandiHouse</h1>
          <p className="mt-1 text-xs tracking-widest text-amber-400">
            ADMIN PANEL
          </p>
        </div>

        <nav className="flex gap-2 overflow-x-auto p-3 md:flex-col md:gap-1 md:p-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-amber-700 text-white"
                    : "text-stone-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4 md:mt-8">
          <p className="truncate text-sm font-medium">
            {user?.name || "Administrator"}
          </p>
          <p className="mt-1 truncate text-xs text-stone-400">
            {user?.email || ""}
          </p>

          <button
            onClick={handleLogout}
            className="mt-4 w-full rounded-lg border border-white/20 px-4 py-2.5 text-left text-sm text-stone-300 transition hover:bg-white/10 hover:text-white"
          >
            Sign out
          </button>

          <a
            href="/"
            className="mt-2 block rounded-lg px-4 py-2 text-sm text-stone-400 hover:bg-white/10 hover:text-white"
          >
            ← View website
          </a>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-4 md:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-stone-400">
              Administration
            </p>
            <h2 className="mt-1 text-lg font-semibold text-stone-800">
              MehandiHouse Management
            </h2>
          </div>

          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
            Admin
          </span>
        </header>

        <div className="p-5 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
