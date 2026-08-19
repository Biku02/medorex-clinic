import { Search } from "lucide-react";

export default function SearchBar({ value, onChange, placeholder = "Search medicines, health products...", className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-300" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-full border border-navy-100 bg-white py-3.5 pl-11 pr-4 text-sm text-navy-800 placeholder:text-navy-300 shadow-soft focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
      />
    </div>
  );
}
