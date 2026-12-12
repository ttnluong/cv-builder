export default function CVPreview({ personal, experience }) {
  return (
    <>
      <header>
        <h1>{personal.name}</h1>
        <address>
          <span>{personal.email}</span>
          <span>{personal.phone}</span>
          <span>{personal.address}</span>
        </address>
        <p>{personal.description}</p>
      </header>
      <section>
        <p>{experience.company}</p>
      </section>
    </>
  );
}
