import { ChevronDown, Edit2, X } from "lucide-react";
import Button from "./Button";

const GranularInput = ({
  id,
  error = false,
  helperText = "a short description about input field",
  startIcon = false,
  endIcon = false,
  containerClassName = "",
  inputClassName = "",
  placeholder = "Enter text here",
  required = true,
  wrapperClassName = "",
  type = "text",
  disabled = false,
  value,
  onChange, // Expects (newValue: string) => void
  ...props
}) => {
  const getBorderClass = () => {
    if (error) return "border-red-400 focus:border-red-500 bg-white";
    if (disabled) return "bg-gray-100 border-gray-200 cursor-not-allowed";
    return "border-gray-300 focus:border-purple-500 bg-white";
  };

  return (
    <div className={`flex flex-col w-full ${containerClassName}`}>
      <div className="flex gap-2">
        <div
          className={` relative flex items-center w-full rounded border transition-all duration-200 ease-in-out overflow-hidden h-[46px] ${getBorderClass()} ${wrapperClassName}`}
        >
          {startIcon && (
            <div className="pl-3 pr-2 text-gray-400 flex items-center justify-center pointer-events-none">
              {startIcon}
            </div>
          )}

          <input
            id={id}
            type={type}
            disabled={disabled}
            placeholder={placeholder}
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)} // Propagate value change
            className={`w-full py-2.5 outline-none bg-transparent text-gray-700 placeholder-gray-400 placeholder:text-sm ${
              startIcon ? "pl-0" : "pl-4"
            } ${endIcon ? "pr-0" : "pr-4"} ${inputClassName}`}
            {...props}
          />

          {endIcon && (
            <div className="pl-2 pr-3 text-gray-400 flex items-center justify-center cursor-pointer">
              {endIcon}
            </div>
          )}
        </div>
      </div>

      {/* {(error || helperText) && (
        <p
          className={`text-xs my-2 ${error ? "text-red-500" : "text-gray-500"}`}
        >
          {typeof error === "string" ? error : helperText}
        </p>
      )} */}
      {error && (
        <p
          className={`text-xs my-2 ${error ? "text-red-500" : "text-gray-500"}`}
        >
          {typeof error === "string" ? error : helperText}
        </p>
      )}
    </div>
  );
};

/**
 * BooleanToggle (Used for type: boolean_toggle)
 */
const BooleanToggle = ({
  id,
  label,
  helperText,
  required,
  value,
  onChange,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex flex-col max-w-[70%]">
          <label
            htmlFor={id}
            className="text-sm font-medium text-gray-700 cursor-pointer"
          >
            {label}
          </label>
          <p className="text-xs text-gray-500 mt-1">{helperText}</p>
        </div>

        <label
          htmlFor={id}
          className="relative inline-flex items-center cursor-pointer"
        >
          <input
            type="checkbox"
            id={id}
            checked={value}
            required={required}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#8b31d6]"></div>
        </label>
      </div>
    </div>
  );
};

/**
 * MOCK GranularSelect for QueryBuilder (using the select tag for simplicity)
 */
const GranularSelect = ({
  value,
  onChange,
  onBlur,
  options,
  className = "",
  ...props
}) => (
  <select
    value={value}
    onChange={onChange}
    onBlur={onBlur}
    className={`px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-blue-500 focus:border-blue-500 text-sm h-10 ${className}`}
    {...props}
  >
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label || option.value}
      </option>
    ))}
  </select>
);

/**
 * MOCK GranularCheckbox for QueryBuilder
 */
const GranularCheckbox = ({ checked, onChange, label, ...props }) => (
  <label className="flex items-center gap-2 text-gray-700 whitespace-nowrap">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="rounded text-blue-600 focus:ring-blue-500"
      {...props}
    />
    <span className="text-sm font-medium">{label}</span>
  </label>
);

export { GranularInput, GranularSelect, GranularCheckbox, BooleanToggle };
