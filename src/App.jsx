import { useState } from "react";
import "./styles/App.css";
import PersonalDetails from "./components/PersonalSection";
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

  return (
    <>
      <main>
        <section className="editor">
          <PersonalDetails
            personal={personal}
            onChange={handlePersonalChange}
            isActive={true}
          />
        </section>
        <section className="preview">
          <CVPreview personal={personal} />
        </section>
      </main>
    </>
  );
}
