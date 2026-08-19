import { motion } from "framer-motion";

const variants = {
  primary: "bg-brand-gradient text-white shadow-lift hover:brightness-105",
  secondary: "bg-white text-navy border border-navy-100 hover:border-primary-300 hover:text-primary-600",
  outline: "bg-transparent text-primary-600 border-2 border-primary-500 hover:bg-primary-50",
  ghost: "bg-transparent text-navy hover:bg-navy-50",
  danger: "bg-danger text-white hover:brightness-105",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon: Icon,
  iconPosition = "left",
  fullWidth = false,
  disabled = false,
  type = "button",
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {Icon && iconPosition === "left" && <Icon size={18} aria-hidden="true" />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={18} aria-hidden="true" />}
    </motion.button>
  );
}
