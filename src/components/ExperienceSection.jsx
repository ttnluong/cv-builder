import { FormInput, FormTextarea } from "./FormElement";
import FormSection from "./FormSection";

function Experience({ entry, onSubmit, onChange }) {
  return (
    <form onSubmit={onSubmit}>
      <FormInput
        label="Company"
        value={entry.company}
        name="company"
        onChange={(e) => onChange(entry.id, e)}
      />
      <FormInput
        label="Position"
        value={entry.position}
        name="position"
        onChange={(e) => onChange(entry.id, e)}
      />
      <FormTextarea
        label="Responsibilities"
        value={entry.responsibilities}
        name="responsibilities"
        onChange={(e) => onChange(entry.id, e)}
      />
      <div className="form-row">
        <FormInput
          label="From"
          value={entry.from}
          name="from"
          onChange={(e) => onChange(entry.id, e)}
        />
        <FormInput
          label="Until"
          value={entry.until}
          name="until"
          onChange={(e) => onChange(entry.id, e)}
        />
      </div>
    </form>
  );
}

export default function ExperienceSection({ experiences, onAdd, onChange }) {
  return (
    <FormSection title="Experience">
      {experiences.map((entry) => (
        <Experience key={entry.id} entry={entry} onChange={onChange} />
      ))}
      <button type="button" onClick={onAdd}>
        Add Experience
      </button>
    </FormSection>
  );
}
