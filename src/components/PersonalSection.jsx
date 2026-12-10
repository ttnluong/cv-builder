import { FormInput }from "./FormElement";

export default function PersonalDetails({ personal, onChange }) {
    return (
        <form>
            <FormInput label="Name" value={personal.name} name="name" onChange={onChange}/>
        </form>
    )
}