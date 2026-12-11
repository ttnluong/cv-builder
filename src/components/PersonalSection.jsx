import { FormInput, FormTextarea } from "./FormElement";

export default function PersonalDetails({ personal, onChange }) {
  return (
    <section className="form-section">
      <h2>Personal Details</h2>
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
        <FormInput
          label="Address"
          value={personal.address}
          name="address"
          onChange={onChange}
        />
      </form>
    </section>
  );
}
