import "../styles/CVPreview.css";

export default function CVPreview({ personal, experiences, educations }) {
  return (
    <div className="preview-section">
      <h3>CV</h3>
      <article className="cv-paper">
        <header>
          <h1>{personal.name}</h1>
          <address>
            <span>{personal.email}</span>
            <span>{personal.phone}</span>
            <span>{personal.address}</span>
          </address>
        </header>
        {personal.description && (
          <section>
            <header>
              <h2>Profile</h2>
              <hr></hr>
            </header>
            <p>{personal.description}</p>
          </section>
        )}
        {experiences.length > 0 && (
          <section>
            <header>
              <h2>Experience</h2>
              <hr></hr>
            </header>
            {experiences.map((entry) => (
              <article key={entry.id}>
                <div className="entry-meta">
                  <h3>{entry.company}</h3>
                  <div className="entry-date">
                    <p>
                      <span>{entry.from}</span>
                      {entry.from && entry.until && "\u00a0- "}
                      <span>{entry.until}</span>
                    </p>
                  </div>
                </div>
                <div className="entry-details">
                  <h3>{entry.position}</h3>
                  <ul>
                    {entry.responsibilities &&
                      entry.responsibilities
                        .split("\n")
                        .map((line, index) => <li key={index}>{line}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </section>
        )}
        {educations.length > 0 && (
          <section>
            <header>
              <h2>Education</h2>
              <hr></hr>
            </header>
            {educations.map((entry) => (
              <article key={entry.id}>
                <div className="entry-meta">
                  <h3>{entry.institution}</h3>
                  <div className="entry-date">
                    <p>
                      <span>{entry.from}</span>
                      {entry.from && entry.until && "\u00a0- "}
                      <span>{entry.until}</span>
                    </p>
                  </div>
                </div>
                <div className="entry-details">
                  <h3>{entry.study}</h3>
                  <p>{entry.additionalInfo}</p>
                </div>
              </article>
            ))}
          </section>
        )}
      </article>
    </div>
  );
}
