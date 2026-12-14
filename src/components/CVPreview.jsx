export default function CVPreview({ personal, experiences }) {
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
        <h2>Experience</h2>
        {experiences.map((entry) => (
          <article>
            <h3>{entry.company}</h3>
            <p>{entry.position}</p>
            <p>{entry.responsibilities}</p>
            <p>{entry.from}</p>
            <p>{entry.until}</p>
          </article>
        ))}
      </section>
    </>
  );
}
