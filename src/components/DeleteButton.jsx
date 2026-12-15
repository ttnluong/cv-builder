import { useState } from "react";

export default function DeleteButton({ entry, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  function handleDeleteClick() {
    setIsConfirmingDelete(true);
  }

  function handleCancelClick() {
    setIsConfirmingDelete(false);
  }

  return isConfirmingDelete ? (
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
    <button type="button" className="btn-primary" onClick={handleDeleteClick}>
      Delete
    </button>
  );
}
