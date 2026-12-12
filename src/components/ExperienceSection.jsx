import FormSection from "./FormSection";

export default function ExperienceSection({ experience, onAdd }) {
  return (
    <FormSection title="Experience">
      <button type="button" onClick={onAdd}>
        Add Experience
      </button>
      {experience.map((entry) => (
        <p key={experience.id}>{entry.company}</p>
      ))}
    </FormSection>
  );
}
