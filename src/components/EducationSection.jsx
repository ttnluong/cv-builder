import { FormInput, FormTextarea } from "./FormElement";
import FormSection from "./FormSection";
import DeleteButton from "./DeleteButton";

function Education({ entry, onChange, onSubmit, onEdit, onDelete }) {
  return entry.isOpen ? (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(entry.id);
      }}
    >
      <FormInput
        label="Institution"
        value={entry.institution}
        name="institution"
        onChange={(e) => onChange(entry.id, e)}
      />
      <FormInput
        label="Study"
        value={entry.study}
        name="study"
        onChange={(e) => onChange(entry.id, e)}
      />
      <FormTextarea
        label="Additional info"
        value={entry.additionalInfo}
        name="additionalInfo"
        onChange={(e) => onChange(entry.id, e)}
      />
      <div className="form-row form-date">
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
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Submit
        </button>
        <DeleteButton entry={entry} onDelete={onDelete} />
      </div>
    </form>
  ) : (
    <div className="summary">
      <div className="summary-details">
        <h4>
          {entry.institution} - {entry.study}
        </h4>
        <p>Additional info | From | Until</p>
      </div>
      <div className="summary-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={() => onEdit(entry.id)}
        >
          Edit
        </button>
        <DeleteButton entry={entry} onDelete={onDelete} />
      </div>
    </div>
  );
}

export default function EducationSection({
  educations,
  onAdd,
  onChange,
  onSubmit,
  onEdit,
  onDelete,
}) {
  return (
    <FormSection title="Education">
      {educations.map((entry) => (
        <Education
          key={entry.id}
          entry={entry}
          onChange={onChange}
          onSubmit={onSubmit}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
      <div className="section-actions">
        <button type="button" className="btn-secondary btn-add" onClick={onAdd}>
          + Add Education
        </button>
      </div>
    </FormSection>
  );
}
