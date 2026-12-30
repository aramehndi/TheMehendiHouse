export default function GalleryCredit({ item, className = "", dark = false }) {
  if (!item.author || !item.source || !item.license || !item.licenseUrl) {
    return null;
  }

  return (
    <span
      className={`inline-flex flex-wrap items-center gap-x-1 text-[10px] leading-4 ${
        dark ? "text-ivory/75" : "text-muted"
      } ${className}`}
    >
      Photo by{" "}
      <a
        href={item.source}
        target="_blank"
        rel="noreferrer"
        className={`underline decoration-gold/60 underline-offset-2 ${
          dark ? "hover:text-gold-light" : "hover:text-burgundy-700"
        }`}
      >
        {item.author}
      </a>
      {item.resized && <span>(resized)</span>}
      <span aria-hidden="true">·</span>
      <a
        href={item.licenseUrl}
        target="_blank"
        rel="noreferrer"
        className={`underline decoration-gold/60 underline-offset-2 ${
          dark ? "hover:text-gold-light" : "hover:text-burgundy-700"
        }`}
      >
        {item.license}
      </a>
    </span>
  );
}
