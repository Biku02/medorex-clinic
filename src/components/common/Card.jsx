export default function Card({ children, className = "", hover = true, ...props }) {
  return (
    <div
      className={`bg-white rounded-xl2 shadow-card border border-navy-50 ${hover ? "transition-all duration-300 hover:shadow-lift hover:-translate-y-1" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
