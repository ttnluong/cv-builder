import { useState } from "react";
import "./styles/App.css";
import PersonalSection from "./components/PersonalSection";
import ExperienceSection from "./components/ExperienceSection";
import EducationSection from "./components/EducationSection";
import CVPreview from "./components/CVPreview";

export default function App() {
  const [personal, setPersonal] = useState({
    name: "Layla",
    description:
      "English teacher who helps students build confidence in speaking and writing through practical, engaging lessons.",
    email: "layla@example.org",
    phone: "+31 6 12345678",
    address: "Utrecht, Netherlands",
  });

  const [isPersonalOpen, setIsPersonalOpen] = useState(true);

  const [experiences, setExperiences] = useState([
    {
      id: "example-experience",
      isOpen: false,
      company: "St. Gregorius College",
      position: "English Teacher",
      responsibilities:
        "Teach English to students aged 12 to 16\nDesign lesson plans and reading activities\nOrganise a weekly conversation club",
      from: "Jul 2024",
      until: "Present",
    },
  ]);

  const [educations, setEducations] = useState([
    {
      id: "exampe-education",
      isOpen: false,
      institution: "Utrecht University",
      study: "BA English Language and Culture",
      additionalInfo: "Minor in Education",
      from: "2019",
      until: "2023",
    },
  ]);

  // Personal

  function handlePersonalChange(e) {
    const field = e.target.name;
    setPersonal({
      ...personal,
      [field]: e.target.value,
    });
  }

  function handlePersonalSubmit(e) {
    e.preventDefault();
    setIsPersonalOpen(false);
  }

  function handlePersonalEdit() {
    setIsPersonalOpen(true);
  }

  // Experience

  function handleExperienceAdd() {
    const entry = {
      id: crypto.randomUUID(),
      isOpen: true,
      company: "",
      position: "",
      responsibilities: "",
      from: "",
      until: "",
    };

    setExperiences([...experiences, entry]);
  }

  function handleExperienceChange(id, e) {
    const field = e.target.name;
    const newList = experiences.map((entry) =>
      entry.id === id
        ? {
            ...entry,
            [field]: e.target.value,
          }
        : entry,
    );
    setExperiences(newList);
  }

  function handleExperienceSubmit(id) {
    const newList = experiences.map((entry) =>
      entry.id === id
        ? {
            ...entry,
            isOpen: false,
          }
        : entry,
    );
    setExperiences(newList);
  }

  function handleExperienceEdit(id) {
    const newList = experiences.map((entry) =>
      entry.id === id
        ? {
            ...entry,
            isOpen: true,
          }
        : entry,
    );
    setExperiences(newList);
  }

  function handleExperienceDelete(id) {
    const newList = experiences.filter((entry) => entry.id !== id);
    setExperiences(newList);
  }

  // Education

  function handleEducationAdd() {
    const entry = {
      id: crypto.randomUUID(),
      isOpen: true,
      institution: "",
      study: "",
      additionalInfo: "",
      from: "",
      until: "",
    };

    setEducations([...educations, entry]);
  }

  function handleEducationChange(id, e) {
    const field = e.target.name;
    const newList = educations.map((entry) =>
      entry.id === id
        ? {
            ...entry,
            [field]: e.target.value,
          }
        : entry,
    );
    setEducations(newList);
  }

  function handleEducationSubmit(id) {
    const newList = educations.map((entry) =>
      entry.id === id
        ? {
            ...entry,
            isOpen: false,
          }
        : entry,
    );
    setEducations(newList);
  }

  function handleEducationEdit(id) {
    const newList = educations.map((entry) =>
      entry.id === id
        ? {
            ...entry,
            isOpen: true,
          }
        : entry,
    );
    setEducations(newList);
  }

  function handleEducationDelete(id) {
    const newList = educations.filter((entry) => entry.id !== id);
    setEducations(newList);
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
            isOpen={isPersonalOpen}
          />
          <ExperienceSection
            experiences={experiences}
            onAdd={handleExperienceAdd}
            onChange={handleExperienceChange}
            onSubmit={handleExperienceSubmit}
            onEdit={handleExperienceEdit}
            onDelete={handleExperienceDelete}
          />
          <EducationSection
            educations={educations}
            onAdd={handleEducationAdd}
            onChange={handleEducationChange}
            onSubmit={handleEducationSubmit}
            onEdit={handleEducationEdit}
            onDelete={handleEducationDelete}
          />
        </section>
        <section className="preview">
          <h2>Preview</h2>
          <CVPreview
            personal={personal}
            experiences={experiences}
            educations={educations}
          />
        </section>
      </main>
    </>
  );
}
