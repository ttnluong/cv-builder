import { useState } from "react";
import { FormInput, FormTextarea } from "./FormElement";
import FormSection from "./FormSection";

function Experience({ entry, onChange, onSubmit, onEdit, onDelete }) {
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
