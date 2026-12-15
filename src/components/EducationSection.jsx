import { useState } from "react";
import { FormInput } from "./FormElement";
import FormSection from "./FormSection";

function Education({ entry, onChange, onSubmit, onEdit, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  function handleDeleteClick() {
    setIsConfirmingDelete(true);
  }

  function handleCancelClick() {
    setIsConfirmingDelete(false);
  }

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
          {isConfirmingDelete ? (
            <div className="confirmation">
              <p>Are you sure?</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onDelete(entry.id)}
              >
                Confirm
              </button>
              <button type="button" className="btn" onClick={handleCancelClick}>
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-primary"
              onClick={handleDeleteClick}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </form>
  ) : (
    <div className="summary">
      <div className="summary-details">
        <h4>
          {entry.institution} - {entry.study}
        </h4>
        <p>From | Until</p>
      </div>
      <div className="summary-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={() => onEdit(entry.id)}
        >
          Edit
        </button>
        {isConfirmingDelete ? (
          <div className="confirmation">
            <p>Are you sure?</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onDelete(entry.id)}
            >
              Confirm
            </button>
            <button type="button" className="btn" onClick={handleCancelClick}>
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn-primary"
            onClick={handleDeleteClick}
          >
            Delete
          </button>
        )}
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
      <button type="button" onClick={onAdd}>
        Add Education
      </button>
    </FormSection>
  );
}
