import { FormInput, FormTextarea } from "./FormElement";
import FormSection from "./FormSection";

function Experience({ entry, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <FormInput
        label="Company"
        value={entry.company}
        name="company"
        onChange={onChange}
      />
      <FormInput
        label="Position"
        value={entry.position}
        name="position"
        onChange={onChange}
      />
      <FormTextarea
        label="Responsibilities"
        value={entry.responsibilities}
        name="responsibilities"
        onChange={onChange}
      />
      <div className="form-row">
        <FormInput
          label="From"
          value={entry.from}
          name="from"
          onChange={onChange}
        />
        <FormInput
          label="Until"
          value={entry.until}
          name="until"
          onChange={onChange}
        />
      </div>
    </form>
  );
}

export default function ExperienceSection({ experience, onAdd }) {
  return (
    <FormSection title="Experience">
      {experience.map((entry) => (
        <Experience entry={entry} />
      ))}
      <button type="button" onClick={onAdd}>
        Add Experience
      </button>
    </FormSection>
  );
}
