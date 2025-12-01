/**
 * Highly Customizable Button Component
 * * Supports variants (colors), sizes, disabled state, and optional icons.
 */

const baseStyle = `
  flex items-center justify-center 
  whitespace-nowrap 
  rounded-lg 
  font-semibold 
  transition-all duration-200 
  focus:outline-none focus:ring-2 focus:ring-offset-2
`;

// Variant Styles
const variantStyles = {
  // Primary (Matching the Advanced Logic purple: #8b31d6)
  primary: `
    bg-[#8b31d6] text-white shadow-md
    hover:bg-[#7a2bc0] 
    focus:ring-[#8b31d6]
  `,
  // Info (Standard Blue for saving)
  info: `
    bg-blue-600 text-white shadow-md
    hover:bg-blue-700
    focus:ring-blue-500
  `,
  // Success (Standard Green for 'Add Another')
  success: `
    bg-green-600 text-white shadow-md
    hover:bg-green-700
    focus:ring-green-500
  `,
  // Secondary (A lighter, utility action style)
  secondary: `
    bg-gray-100 text-gray-700 shadow-sm border border-gray-300
    hover:bg-gray-200 
    focus:ring-gray-400
  `,
  // Danger (For destructive actions)
  danger: `
    bg-red-600 text-white shadow-md
    hover:bg-red-700 
    focus:ring-red-500
  `,
  // Ghost (Minimalist, useful for table actions)
  ghost: `
    bg-transparent text-[#8b31d6]
    hover:bg-[#8b31d6]/10
    focus:ring-[#8b31d6]
  `,
};

// Size Styles
const sizeStyles = {
  // Matches the height of the standard input field (46px)
  lg: "h-[46px] px-6 text-base",
  // Standard size, suitable for the ActionButtons group
  md: "h-12 px-6 text-base",
  // Smallest size, great for compact UI
  sm: "h-8 px-3 text-xs",
};

// Icon Spacing
const iconSpacing = {
  lg: "mr-2",
  md: "mr-2",
  sm: "mr-1.5",
};

const Button = ({
  children,
  onClick,
  variant = "primary", // 'primary', 'secondary', 'danger', 'ghost'
  size = "lg", // 'lg', 'md', 'sm'
  disabled = false,
  className = "", // Allows custom Tailwind classes to be injected
  icon: Icon, // Optional icon component/element
  ...props // All other standard button props (type, name, etc.)
}) => {
  const variantClass = variantStyles[variant] || variantStyles.primary;
  const sizeClass = sizeStyles[size] || sizeStyles.lg;
  const iconSpacingClass = iconSpacing[size] || iconSpacing.lg;

  // Disabled state styling
  const disabledClass = disabled
    ? "opacity-60 cursor-not-allowed pointer-events-none"
    : "";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variantClass} ${sizeClass} ${disabledClass} ${className}`}
      {...props}
    >
      {/* Icon Slot */}
      {Icon && <span className={iconSpacingClass}>{Icon}</span>}

      {/* Button Content */}
      {children}
    </button>
  );
};

export default Button;
