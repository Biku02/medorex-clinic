const styles = {
  primary: "bg-primary-50 text-primary-700",
  navy: "bg-navy-50 text-navy-700",
  danger: "bg-red-50 text-danger",
  success: "bg-green-50 text-success",
  warning: "bg-amber-50 text-amber-700",
};

export default function Badge({ children, variant = "primary", className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}
