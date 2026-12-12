import { FormInput, FormTextarea } from "./FormElement";
import FormSection from "./FormSection";

export default function PersonalSection({
  personal,
  onChange,
  onSubmit,
  onEdit,
  open,
}) {
  return (
    <FormSection title="Personal Details">
      {open ? (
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
            <button type="submit">Submit</button>
          </div>
        </form>
      ) : (
        <div>
          <h4>{personal.name}</h4>
          <div className="summary-actions">
            <button type="button" onClick={onEdit}>
              Edit
            </button>
          </div>
        </div>
      )}
    </FormSection>
  );
}
