import { Link } from "react-router-dom";
import { BadgeCheck, MapPin, Star, Clock3, ArrowUpRight } from "lucide-react";

export default function ArtistCard({ artist }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-brand-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={artist.profileImage}
          alt={artist.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {artist.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-brand-700 shadow-sm">
            Featured artist
          </span>
        )}
        {artist.verified && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-brand-700 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
            <BadgeCheck size={14} /> Verified
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl text-ink">{artist.name}</h3>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={15} /> {artist.city}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">
            <Star size={14} fill="currentColor" /> {artist.rating}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {artist.specialties.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-y border-brand-100 py-4 text-sm">
          <div className="flex items-center gap-2 text-muted">
            <Clock3 size={16} /> {artist.experience}
          </div>
          <div className="text-right text-muted">
            {artist.reviewCount} reviews
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-muted">Starting from</p>
            <p className="text-xl font-bold text-ink">
              ₹{artist.price.toLocaleString("en-IN")}
            </p>
          </div>
          <Link
            to={`/artists/${artist.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            View profile <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
