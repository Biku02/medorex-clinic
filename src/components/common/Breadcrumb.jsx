import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-sm text-navy-400 mb-4">
      <Link to="/" className="flex items-center gap-1 hover:text-primary-600">
        <Home size={14} /> Home
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1.5">
          <ChevronRight size={14} />
          {item.path ? (
            <Link to={item.path} className="hover:text-primary-600">
              {item.label}
            </Link>
          ) : (
            <span className="text-navy-600 font-medium" aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
