export default function FormInput({ label, type = 'text', ...props}) {
    return (
    <label>
        {label}
        <input type={type} {...props} />
    </label>
    );
}