import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";

const statuses = ["pending", "confirmed", "completed", "cancelled"];

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

function formatPrice(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");
  const [error, setError] = useState("");

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const query = new URLSearchParams({ page: String(page), limit: "20" });
      if (statusFilter) query.set("status", statusFilter);

      const response = await apiRequest(
        `/api/bookings/admin/all?${query.toString()}`,
      );

      setBookings(Array.isArray(response.bookings) ? response.bookings : []);
      setTotalPages(Math.max(1, response.pagination?.totalPages || 1));
    } catch (loadError) {
      setError(loadError.message || "Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  async function updateStatus(bookingId, status) {
    setUpdatingId(bookingId);
    setError("");

    try {
      await apiRequest(`/api/bookings/admin/${bookingId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await loadBookings();
    } catch (updateError) {
      setError(updateError.message || "Unable to update booking status.");
    } finally {
      setUpdatingId("");
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-stone-400">
            Administration
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-stone-900">
            Booking management
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Review booking requests and update their status.
          </p>
        </div>

        <label className="text-sm font-medium text-stone-700">
          Filter by status
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
            className="mt-1 block rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">All bookings</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <p
          role="alert"
          className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
        {loading ? (
          <p className="p-8 text-center text-sm text-stone-500">
            Loading bookings...
          </p>
        ) : bookings.length === 0 ? (
          <p className="p-8 text-center text-sm text-stone-500">
            No bookings match this filter.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-5 py-4">
                    Booking
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Customer
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Service & package
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Event date
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Estimate
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {bookings.map((booking) => (
                  <tr key={booking._id} className="align-top hover:bg-stone-50">
                    <td className="px-5 py-4 font-medium text-stone-800">
                      {booking.reference || booking._id?.slice(-8) || "—"}
                    </td>
                    <td className="px-5 py-4 text-stone-700">
                      <p>{booking.customerName || "Customer"}</p>
                      <p className="mt-1 text-xs text-stone-500">
                        {booking.phone}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-stone-700">
                      <p>{booking.serviceName || booking.serviceId}</p>
                      <p className="mt-1 text-xs text-stone-500">
                        {booking.packageName || booking.packageId}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-stone-600">
                      {formatDate(booking.date)}
                      <p className="mt-1 text-xs text-stone-500">
                        {booking.time}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-medium text-stone-800">
                      {formatPrice(booking.totalPrice)}
                    </td>
                    <td className="px-5 py-4">
                      <label className="sr-only" htmlFor={`status-${booking._id}`}>
                        Booking status for {booking.reference || booking._id}
                      </label>
                      <select
                        id={`status-${booking._id}`}
                        value={booking.status || "pending"}
                        disabled={updatingId === booking._id}
                        onChange={(event) =>
                          updateStatus(booking._id, event.target.value)
                        }
                        className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 disabled:opacity-60"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-sm text-stone-600">
        <button
          type="button"
          disabled={loading || page <= 1}
          onClick={() => setPage((current) => Math.max(1, current - 1))}
          className="rounded-lg border border-stone-300 bg-white px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>
        <p aria-live="polite">
          Page {page} of {totalPages}
        </p>
        <button
          type="button"
          disabled={loading || page >= totalPages}
          onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          className="rounded-lg border border-stone-300 bg-white px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </section>
  );
}
