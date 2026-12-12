function Input({
  label,
  placeholder = "",
  value,
  onChange,
  type = "text",
  error,
  className = "",
}) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm font-medium">
          {label}
        </label>
      )}

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`rounded-lg border px-3 py-2 outline-none focus:border-blue-500 ${className}`}
      />

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

export default Input;