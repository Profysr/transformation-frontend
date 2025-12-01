import { ChevronDown, Edit2, X } from "lucide-react";
import Button from "./Button";

/**
 * LogicFieldWrapper: Provides a unified header (label, helper text, and toggle button)
 * for both simple input and advanced logic builders.
 */
const LogicFieldWrapper = ({
  label,
  helperText,
  required = true,
  fieldId,
  expandedLogic,
  onToggleLogic,
  isLogicConfigured,
  children,
}) => {
  const isExpanded = expandedLogic === fieldId;

  // Determine the button state and text dynamically
  let buttonText, buttonAction, buttonIcon, buttonVariant;

  if (isExpanded) {
    buttonText = "Switch to Simple Input";
    buttonIcon = <X size={18} />;
    buttonVariant = "secondary";
  } else if (isLogicConfigured) {
    buttonText = "Edit Advanced Logic";
    buttonIcon = <Edit2 size={18} />;
    buttonVariant = "ghost";
  } else {
    buttonText = "Advanced Logic";
    buttonIcon = <ChevronDown size={18} />;
    buttonVariant = "ghost";
  }

  // The action is always to toggle the state for this field
  buttonAction = () => onToggleLogic(fieldId);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-start">
        {/* Field Label and Description */}
        <div className="flex flex-col max-w-[70%]">
          <label className="text-sm font-medium text-gray-700 block">
            {label}
            {required && <span className="text-red-500"> *</span>}
            {!required && <span className="text-gray-500"> (Optional)</span>}
          </label>
          <p className="text-xs text-gray-500 mt-1">{helperText}</p>
        </div>

        {/* Toggle Button */}
        <Button
          variant={buttonVariant}
          size="sm"
          onClick={buttonAction}
          className={`h-9 w-[200px] flex-shrink-0 ${
            isExpanded ? "border border-gray-300" : ""
          }`}
          icon={buttonIcon}
        >
          {buttonText}
        </Button>
      </div>

      {/* The actual input field or query builder content */}
      <div>{children}</div>
    </div>
  );
};
export default LogicFieldWrapper;
