import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Star,
  MapPin,
  BadgeCheck,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import ArtistCard from "../components/artists/ArtistCard";
import { artists, artistCities, artistSpecialties } from "../data/artists";

export default function Artists() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [city, setCity] = useState("All cities");
  const [rating, setRating] = useState("Any rating");
  const [sort, setSort] = useState("Recommended");

  const filteredArtists = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = artists.filter((artist) => {
      const matchesSearch =
        !query ||
        [
          artist.name,
          artist.city,
          ...artist.specialties,
          ...artist.serviceTypes,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      const matchesSpecialty =
        specialty === "All" || artist.specialties.includes(specialty);

      const matchesCity = city === "All cities" || artist.city === city;

      const matchesRating =
        rating === "Any rating" || artist.rating >= Number(rating);

      return matchesSearch && matchesSpecialty && matchesCity && matchesRating;
    });

    return [...result].sort((a, b) => {
      if (sort === "Price: Low to High") return a.price - b.price;
      if (sort === "Price: High to Low") return b.price - a.price;
      if (sort === "Rating") return b.rating - a.rating;
      return Number(b.featured) - Number(a.featured) || b.rating - a.rating;
    });
  }, [search, specialty, city, rating, sort]);

  const clearFilters = () => {
    setSearch("");
    setSpecialty("All");
    setCity("All cities");
    setRating("Any rating");
    setSort("Recommended");
  };

  const hasFilters =
    search ||
    specialty !== "All" ||
    city !== "All cities" ||
    rating !== "Any rating";

  return (
    <div>
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-600">
              Find your artist
            </p>
            <h1 className="mt-3 font-display text-5xl leading-tight text-ink sm:text-6xl">
              Meet the artists behind the mehendi.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Browse verified artists, compare styles and prices, explore their
              work, then choose the artist who feels right for your occasion.
            </p>
          </div>

          <div className="mt-10 rounded-[2rem] border border-brand-100 bg-white p-4 shadow-sm">
            <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr_auto]">
              <label className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50 px-4 py-3">
                <Search className="text-muted" size={20} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search artist, style or service..."
                  className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
                />
              </label>

              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="rounded-2xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink outline-none"
              >
                {artistSpecialties.map((item) => (
                  <option key={item} value={item}>
                    {item === "All" ? "All styles" : item}
                  </option>
                ))}
              </select>

              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="rounded-2xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink outline-none"
              >
                {artistCities.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="rounded-2xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink outline-none"
              >
                <option>Any rating</option>
                <option value="4.9">4.9+ rating</option>
                <option value="4.8">4.8+ rating</option>
                <option value="4.7">4.7+ rating</option>
              </select>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                <SlidersHorizontal size={17} /> Reset
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-brand-100 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-600">
              {filteredArtists.length} artists
            </p>
            <h2 className="mt-1 font-display text-3xl text-ink">
              Choose your match
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-brand-700"
              >
                <X size={15} /> Clear filters
              </button>
            )}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-brand-100 bg-white px-4 py-2.5 text-sm text-ink outline-none"
            >
              <option>Recommended</option>
              <option>Rating</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredArtists.length ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredArtists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[2rem] border border-dashed border-brand-200 bg-brand-50 p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-600">
              <Search size={24} />
            </div>
            <h3 className="mt-5 font-display text-2xl text-ink">
              No artists found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              Try a different style, rating or search term. You can also clear
              the filters.
            </p>
            <button
              onClick={clearFilters}
              className="mt-5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <BadgeCheck className="text-brand-300" size={22} />
              <h3 className="mt-4 font-display text-2xl text-white">
                Verified artists
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/65">
                Profiles are reviewed before artists are listed on MehendiHouse.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <Star className="text-brand-300" size={22} />
              <h3 className="mt-4 font-display text-2xl text-white">
                Real reviews
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/65">
                Ratings and reviews will come from completed bookings once the
                backend is connected.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <MapPin className="text-brand-300" size={22} />
              <h3 className="mt-4 font-display text-2xl text-white">
                Home service
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/65">
                Book an artist for your home, venue or selected service
                location.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
