export const formatCurrency = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export const calcDiscount = (price, mrp) => Math.round(((mrp - price) / mrp) * 100);

export const truncate = (text, len = 100) =>
  text && text.length > len ? `${text.slice(0, len)}...` : text;
// Turns "Dr. Arjun Mehta" into "AM" — used for avatar placeholders instead of photos.
export const getInitials = (fullName = "") => {
  const cleaned = fullName.replace(/^Dr\.?\s*/i, "");
  const parts = cleaned.trim().split(/\s+/);
  const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || "");
  return initials.join("");
};