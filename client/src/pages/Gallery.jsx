import { useMemo, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import GalleryCredit from "../components/gallery/GalleryCredit";
import { galleryCategories, galleryItems } from "../data/gallery";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const lastTrigger = useRef(null);
  const filteredGallery = useMemo(
    () =>
      activeCategory === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const openLightbox = (index, event) => {
    lastTrigger.current = event.currentTarget;
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const navigateLightbox = (direction) => {
    setActiveImageIndex((current) => {
      if (current === null) return current;
      return (
        (current + direction + filteredGallery.length) % filteredGallery.length
      );
    });
  };

  useEffect(() => {
    if (activeImageIndex === null) return undefined;

    return () => {
      lastTrigger.current?.focus();
    };
  }, [activeImageIndex !== null]);

  return (
    <>
      <section className="section section-ivory">
        <div className="container-wide">
          <header className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-gold">The Portfolio</p>
            <h1 className="section-heading section-heading-center">
              Mehendi, in every detail.
            </h1>
            <p className="section-copy mx-auto mt-5">
              A collection of expressive patterns, wedding rituals and
              celebration-ready artistry. Find the style that feels like you.
            </p>
          </header>

          <div
            className="mt-9 flex gap-2 overflow-x-auto pb-2 sm:justify-center"
            role="group"
            aria-label="Filter gallery by category"
          >
            {galleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  activeCategory === category
                    ? "border-burgundy-800 bg-burgundy-800 text-ivory"
                    : "border-gold/35 bg-white/70 text-burgundy-800 hover:border-gold hover:bg-cream"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="sr-only" aria-live="polite">
            Showing {filteredGallery.length}{" "}
            {activeCategory === "All" ? "gallery images" : `${activeCategory} images`}
          </p>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredGallery.map((item, index) => (
              <article
                key={item.id}
                className="min-w-0"
              >
                <figure className="group relative overflow-hidden rounded-2xl border border-gold/15 bg-beige shadow-[0_14px_40px_rgba(57,16,25,0.09)]">
                  <button
                    type="button"
                    onClick={(event) => openLightbox(index, event)}
                    aria-label={`View ${item.title} full screen`}
                    className="relative block aspect-[4/5] w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-burgundy-950/80 via-burgundy-950/0 to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-white/50 bg-burgundy-950/40 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand size={17} aria-hidden="true" />
                    </span>
                    <span className="absolute inset-x-5 bottom-5 translate-y-2 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-gold-light">
                        {item.category}
                      </span>
                      <span className="mt-1 block font-serif text-xl font-semibold">
                        {item.title}
                      </span>
                    </span>
                  </button>
                </figure>

                <div className="px-1 pt-3">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-serif text-lg font-semibold leading-tight text-burgundy-900">
                      {item.title}
                    </h2>
                    <span className="shrink-0 pt-1 text-[9px] font-bold uppercase tracking-[0.13em] text-gold-dark">
                      {item.category}
                    </span>
                  </div>
                  <GalleryCredit item={item} className="mt-1" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeImageIndex !== null && (
        <GalleryLightbox
          item={filteredGallery[activeImageIndex]}
          index={activeImageIndex}
          total={filteredGallery.length}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      )}
    </>
  );
}

function GalleryLightbox({ item, index, total, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (!dialog.open) dialog.showModal();
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const closeDialog = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    else onClose();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDialog();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      onNavigate(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onNavigate(1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="gallery-lightbox-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-ivory backdrop:bg-[#1a1012]/95"
    >
      <div className="flex h-full flex-col px-4 py-4 sm:px-8 sm:py-6">
        <div className="flex shrink-0 items-center justify-between">
          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-gold-light sm:text-[10px]">
            The Mehendi House · Portfolio
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDialog}
            aria-label="Close image viewer"
            className="grid size-11 place-items-center rounded-full border border-white/25 bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center py-5">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            aria-label="Previous image"
            className="absolute left-0 z-10 grid size-10 place-items-center rounded-full border border-white/25 bg-black/30 transition-colors hover:bg-white/20 sm:left-2 sm:size-12"
          >
            <ChevronLeft size={23} aria-hidden="true" />
          </button>

          <figure className="flex min-h-0 max-w-[calc(100%-5.5rem)] flex-col items-center justify-center">
            <img
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className="max-h-[calc(100dvh-13rem)] max-w-full rounded-lg object-contain shadow-2xl"
              decoding="async"
            />
            <figcaption className="mt-4 max-w-2xl text-center">
              <h2
                id="gallery-lightbox-title"
                className="font-serif text-2xl font-semibold sm:text-3xl"
              >
                {item.title}
              </h2>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-light">
                {item.category}
              </p>
              <GalleryCredit
                item={item}
                dark
                className="mt-2 justify-center text-center"
              />
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={() => onNavigate(1)}
            aria-label="Next image"
            className="absolute right-0 z-10 grid size-10 place-items-center rounded-full border border-white/25 bg-black/30 transition-colors hover:bg-white/20 sm:right-2 sm:size-12"
          >
            <ChevronRight size={23} aria-hidden="true" />
          </button>
        </div>

        <p
          className="shrink-0 text-center text-[10px] font-semibold tracking-[0.15em] text-white/70"
          aria-live="polite"
        >
          {index + 1} / {total}
          <span className="ml-3 hidden sm:inline">
            Use ← and → to browse
          </span>
        </p>
      </div>
    </dialog>
  );
}
