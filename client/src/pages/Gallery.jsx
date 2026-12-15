export default function Gallery() {
  return (
    <Page
      title="Gallery"
      text="The portfolio and category-based gallery will be built next."
    />
  );
}
function Page({ title, text }) {
  return (
    <section className="container-page py-24">
      <h1 className="display-font text-5xl font-bold">{title}</h1>
      <p className="mt-4 text-muted">{text}</p>
    </section>
  );
}
