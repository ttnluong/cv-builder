import { useState } from "react";
import "./App.css";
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

  function handleChange(e) {
    const name = e.target.name;
    setPersonal({
      ...personal,
      [name]: e.target.value,
    });
  }

  return (
    <>
      <main>
        <PersonalDetails
          personal={personal}
          onChange={handleChange}
          isActive={true}
        />
      </main>
      <aside>
        <CVPreview personal={personal} />
      </aside>
    </>
  );
}
