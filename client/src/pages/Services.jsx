import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { serviceCategories, services } from "../data/services";
import ServiceCard from "../components/services/ServiceCard";

export default function Services() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return services.filter((service) => {
      const matchesCategory =
        category === "All" || service.category === category;

      const searchable =
        `${service.title} ${service.description} ${service.tags.join(" ")}`.toLowerCase();

      return matchesCategory && (!query || searchable.includes(query));
    });
  }, [category, search]);

  return (
    <>
      <section className="bg-brand-50">
        <div className="container-page py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              <Sparkles size={15} /> Our services
            </div>
            <h1 className="display-font mt-3 text-5xl font-bold tracking-tight sm:text-6xl">
              Mehndi for every celebration.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              From intricate bridal stories to simple everyday designs, choose a
              service that fits your occasion, style and budget.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 rounded-3xl border border-black/7 bg-white p-3 shadow-sm md:flex-row">
            <label className="flex flex-1 items-center gap-3 rounded-2xl bg-brand-50 px-4 py-3">
              <Search size={18} className="text-brand-600" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search bridal, Arabic, guest..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </label>

            <div className="flex items-center gap-2 overflow-x-auto px-1 py-1 md:max-w-[68%]">
              <SlidersHorizontal
                size={17}
                className="ml-1 shrink-0 text-muted"
              />
              {serviceCategories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${
                    category === item
                      ? "bg-brand-600 text-white"
                      : "bg-brand-50 text-brand-700 hover:bg-brand-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-18">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted">
              {filteredServices.length} service
              {filteredServices.length !== 1 ? "s" : ""} available
            </p>
            <h2 className="display-font mt-1 text-3xl font-bold">
              Choose your experience
            </h2>
          </div>
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-xs font-bold text-brand-700 hover:underline"
            >
              Clear search
            </button>
          )}
        </div>

        {filteredServices.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-black/15 px-6 py-16 text-center">
            <p className="font-bold">No services found</p>
            <p className="mt-2 text-sm text-muted">
              Try another search or category.
            </p>
          </div>
        )}
      </section>

      <section className="container-page pb-20">
        <div className="rounded-[2rem] bg-sand px-7 py-10 sm:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            <Feature
              title="Transparent pricing"
              text="See starting prices before you begin your booking."
            />
            <Feature
              title="Real portfolios"
              text="Choose from actual artist work and design styles."
            />
            <Feature
              title="Flexible booking"
              text="Select your date, location and preferred package."
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Feature({ title, text }) {
  return (
    <div>
      <div className="mb-3 size-2 rounded-full bg-brand-600" />
      <h3 className="font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
    </div>
  );
}
