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

  const [open, setOpen] = useState(true);

  function handleSubmit(e) {
    e.preventDefault();
    setOpen(false);
  }

  function handleEdit() {
    setOpen(true);
  }

  const [experience, setExperience] = useState([]);

  function handleExperienceAdd() {
    const entry = {
      id: crypto.randomUUID(),
      open: true,
      company: "test",
      position: "",
      responsibilities: "",
      from: "",
      until: "",
    };

    setExperience([...experience, entry]);
  }

  function handleExperienceChange(e) {
    const field = e.target.name;
    setExperience({
      ...experience,
      [field]: e.target.value,
    });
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
            onSubmit={handleSubmit}
            onEdit={handleEdit}
            open={open}
          />
          <ExperienceSection
            experience={experience}
            onAdd={handleExperienceAdd}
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
