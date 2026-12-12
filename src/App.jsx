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
      <main>
        <section className="editor">
          <PersonalSection
            personal={personal}
            onChange={handlePersonalChange}
            onSubmit={handleSubmit}
            onEdit={handleEdit}
            open={open}
          />
        </section>
        <section className="preview">
          <CVPreview personal={personal} />
        </section>
      </main>
    </>
  );
}
