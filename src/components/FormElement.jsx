export function FormInput({ label, type = 'text', ...props}) {
    return (
    <label>
        <span>{label}</span>
        <input type={type} {...props} />
    </label>
    );
}

export function FormTextarea({ label, ...props}) {
    return (
    <label>
        <span>{label}</span>
        <textarea {...props} />
    </label>
    );
}