import { FormInput, FormTextarea } from "./FormElement";
import FormSection from "./FormSection";

export default function PersonalSection({
  personal,
  onChange,
  onSubmit,
  onEdit,
  isOpen,
}) {
  return (
    <FormSection title="Personal Details">
      {isOpen ? (
        <form onSubmit={onSubmit}>
          <FormInput
            label="Name"
            value={personal.name}
            name="name"
            onChange={onChange}
          />
          <FormTextarea
            label="Description"
            value={personal.description}
            name="description"
            onChange={onChange}
          />
          <div className="form-row">
            <FormInput
              label="Email"
              value={personal.email}
              name="email"
              onChange={onChange}
            />
            <FormInput
              label="Phone"
              value={personal.phone}
              name="phone"
              onChange={onChange}
            />
          </div>
          <FormInput
            label="Address"
            value={personal.address}
            name="address"
            onChange={onChange}
          />
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Submit
            </button>
          </div>
        </form>
      ) : (
        <div className="summary">
          <div className="summary-details">
            <h4>{personal.name}</h4>
            <p>Description | Email | Phone | Address</p>
          </div>
          <div className="summary-actions">
            <button type="button" className="btn-primary" onClick={onEdit}>
              Edit
            </button>
          </div>
        </div>
      )}
    </FormSection>
  );
}
