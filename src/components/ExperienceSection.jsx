import { FormInput, FormTextarea } from "./FormElement";
import FormSection from "./FormSection";

function Experience({ entry, onChange, onSubmit, onEdit, onDelete }) {
  return entry.isOpen ? (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(entry.id);
      }}
    >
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
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Submit
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => onDelete(entry.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </form>
  ) : (
    <div className="summary">
      <div className="summary-details">
        <h4>
          {entry.company} - {entry.position}
        </h4>
        <p>Responsibilities | From | Until</p>
      </div>
      <div className="summary-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={() => onEdit(entry.id)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={() => onDelete(entry.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default function ExperienceSection({
  experiences,
  onAdd,
  onChange,
  onSubmit,
  onEdit,
  onDelete,
}) {
  return (
    <FormSection title="Experience">
      {experiences.map((entry) => (
        <Experience
          key={entry.id}
          entry={entry}
          onChange={onChange}
          onSubmit={onSubmit}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
      <button type="button" onClick={onAdd}>
        Add Experience
      </button>
    </FormSection>
  );
}
