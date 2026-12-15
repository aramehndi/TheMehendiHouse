export default function Contact() {
  return (
    <Page
      title="Contact"
      text="Customer support and enquiry functionality will be built here."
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
