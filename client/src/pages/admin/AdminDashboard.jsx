import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../lib/api";

const initialStats = {
  total: 0,
  pending: 0,
  confirmed: 0,
  completed: 0,
  cancelled: 0,
};

function StatCard({ title, value, description }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-stone-500">{title}</p>
      <p className="mt-3 text-3xl font-semibold text-stone-900">{value}</p>
      <p className="mt-2 text-xs text-stone-400">{description}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(initialStats);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest(
          "/api/bookings/admin/all?limit=100&page=1",
        );

        const bookings = data.bookings || [];

        setStats({
          total: data.pagination?.total ?? bookings.length,
          pending: bookings.filter((b) => b.status === "pending").length,
          confirmed: bookings.filter((b) => b.status === "confirmed").length,
          completed: bookings.filter((b) => b.status === "completed").length,
          cancelled: bookings.filter((b) => b.status === "cancelled").length,
        });

        setRecentBookings(bookings.slice(0, 5));
      } catch (err) {
        setError(err.message || "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="py-16 text-center text-stone-500">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <h3 className="font-semibold text-red-800">
          Dashboard could not be loaded
        </h3>
        <p className="mt-2 text-sm text-red-700">{error}</p>
        <p className="mt-2 text-xs text-red-600">
          Check that you are logged in with an admin account.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Here's what's happening with your bookings.
          </p>
        </div>

        <Link
          to="/admin/bookings"
          className="rounded-lg bg-amber-800 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-900"
        >
          Manage Bookings
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total Bookings"
          value={stats.total}
          description="All bookings received"
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          description="Awaiting confirmation"
        />
        <StatCard
          title="Confirmed"
          value={stats.confirmed}
          description="Accepted bookings"
        />
        <StatCard
          title="Completed"
          value={stats.completed}
          description="Successfully completed"
        />
        <StatCard
          title="Cancelled"
          value={stats.cancelled}
          description="Cancelled bookings"
        />
      </div>

      <section className="mt-8 overflow-hidden rounded-xl border border-stone-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 px-5 py-5">
          <div>
            <h2 className="font-semibold text-stone-900">Recent Bookings</h2>
            <p className="mt-1 text-xs text-stone-500">
              Latest bookings received by MehendiHouse
            </p>
          </div>

          <Link
            to="/admin/bookings"
            className="text-sm font-medium text-amber-800 hover:underline"
          >
            View all →
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <p className="p-8 text-center text-sm text-stone-500">
            No bookings have been received yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th className="px-5 py-4">Booking ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-100">
                {recentBookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-stone-50">
                    <td className="px-5 py-4 font-medium text-stone-800">
                      {booking.reference || booking._id?.slice(-8)}
                    </td>
                    <td className="px-5 py-4 text-stone-700">
                      {booking.customerName || "Customer"}
                    </td>
                    <td className="px-5 py-4 text-stone-700">
                      {booking.serviceName || booking.serviceId || "Mehendi"}
                    </td>
                    <td className="px-5 py-4 text-stone-600">
                      {booking.date
                        ? new Date(booking.date).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium capitalize text-stone-700">
                        {booking.status || "pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
