function Button({
  icon: Icon,
  label,
  onClick,
  variant = "primary",
  className = "",
}) {
  const colorStyles = {
    success: "bg-green-50 text-green-600 hover:bg-green-100",
    primary: "bg-blue-50 text-blue-600 hover:bg-blue-100",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
  };

  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-md transition-colors text-sm font-semibold ${colorStyles[variant]} ${className}`}
    >
      {/* Render the Lucide icon if one is provided */}
      {Icon && <Icon size={16} />}
      <span>{label}</span>
    </button>
  );
}

export default Button;
