import { CalendarDays, MapPin, Sparkles, Search } from "lucide-react";

export default function BookingSearch() {
  return (
    <div className="rounded-3xl border border-black/10 bg-white p-3 shadow-[0_18px_60px_rgba(36,27,25,0.12)]">
      <div className="grid gap-2 md:grid-cols-[1fr_1fr_1fr_auto]">
        <label className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-brand-50">
          <Sparkles className="text-brand-600" size={19} />
          <span className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
              Service
            </span>
            <select className="w-full bg-transparent text-sm font-semibold outline-none">
              <option>Bridal Mehendi</option>
              <option>Engagement Mehendi</option>
              <option>Guest Mehendi</option>
              <option>Festival Mehendi</option>
            </select>
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-brand-50">
          <CalendarDays className="text-brand-600" size={19} />
          <span className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
              Event date
            </span>
            <input
              type="date"
              className="w-full bg-transparent text-sm font-semibold outline-none"
            />
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-brand-50">
          <MapPin className="text-brand-600" size={19} />
          <span className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
              Location
            </span>
            <input
              placeholder="Patna, Bihar"
              className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-ink/70"
            />
          </span>
        </label>

        <button className="flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700">
          <Search size={18} />
          Find Artists
        </button>
      </div>
    </div>
  );
}
