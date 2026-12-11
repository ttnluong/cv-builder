import { FormInput, FormTextarea } from "./FormElement";
import FormSection from "./FormSection";

export default function PersonalDetails({ personal, onChange }) {
  return (
    <FormSection title="Personal Details">
      <form>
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
      </form>
    </FormSection>
  );
}
