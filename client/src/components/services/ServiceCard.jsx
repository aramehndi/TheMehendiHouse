import { ArrowRight, Clock3, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ServiceCard({ service }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-black/7 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/services/${service.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          {service.popular && (
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-700 shadow">
              Popular
            </span>
          )}
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">
              {service.category}
            </span>
            <h3 className="display-font mt-1 text-2xl font-bold">
              {service.title}
            </h3>
          </div>
          <Sparkles size={18} className="mt-1 shrink-0 text-brand-400" />
        </div>

        <p className="mt-3 min-h-12 text-sm leading-6 text-muted">
          {service.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {service.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-black/5 pt-4">
          <div>
            <p className="text-[11px] text-muted">{service.unit}</p>
            <p className="text-lg font-extrabold">
              {money.format(service.price)}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-muted">
            <Clock3 size={14} />
            {service.duration}
          </div>
        </div>

        <Link
          to={`/services/${service.id}`}
          className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
        >
          View service <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
