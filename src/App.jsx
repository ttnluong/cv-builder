import { useState } from "react";
import "./styles/App.css";
import PersonalSection from "./components/PersonalSection";
import ExperienceSection from "./components/ExperienceSection";
import CVPreview from "./components/CVPreview";

export default function App() {
  const [personal, setPersonal] = useState({
    name: "",
    description: "",
    email: "",
    phone: "",
    address: "",
  });

  function handlePersonalChange(e) {
    const field = e.target.name;
    setPersonal({
      ...personal,
      [field]: e.target.value,
    });
  }

  const [isPersonalOpen, setIsPersonalOpen] = useState(true);

  function handlePersonalSubmit(e) {
    e.preventDefault();
    setIsPersonalOpen(false);
  }

  function handlePersonalEdit() {
    setIsPersonalOpen(true);
  }

  const [experience, setExperience] = useState([]);

  function handleExperienceAdd() {
    const entry = {
      id: crypto.randomUUID(),
      open: true,
      company: "",
      position: "",
      responsibilities: "",
      from: "",
      until: "",
    };

    setExperience([...experience, entry]);
  }

  function handleExperienceChange(id, e) {
    const field = e.target.name;
    const newList = experience.map((entry) =>
      entry.id === id
        ? {
            ...entry,
            [field]: e.target.value,
          }
        : entry,
    );
    setExperience(newList);
  }

  return (
    <>
      <header>
        <h1>CV Builder</h1>
      </header>
      <main>
        <section className="editor">
          <h2>Edit Details</h2>
          <PersonalSection
            personal={personal}
            onChange={handlePersonalChange}
            onSubmit={handlePersonalSubmit}
            onEdit={handlePersonalEdit}
            open={isPersonalOpen}
          />
          <ExperienceSection
            experience={experience}
            onAdd={handleExperienceAdd}
            onChange={handleExperienceChange}
          />
        </section>
        <section className="preview">
          <h2>Preview</h2>
          <CVPreview personal={personal} experience={experience} />
        </section>
      </main>
    </>
  );
}
