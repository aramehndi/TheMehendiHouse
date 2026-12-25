export default function About() {
  return (
    <Page
      title="About MehendiHouse"
      text="A modern platform for discovering and booking mehendi artists."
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
