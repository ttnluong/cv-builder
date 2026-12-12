import { useState } from "react";
import "./styles/App.css";
import PersonalSection from "./components/PersonalSection";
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
    const name = e.target.name;
    setPersonal({
      ...personal,
      [name]: e.target.value,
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
        </section>
        <section className="preview">
          <h2>Preview</h2>
          <CVPreview personal={personal} />
        </section>
      </main>
    </>
  );
}
