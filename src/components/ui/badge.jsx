// src/components/ui/badge.jsx
export function Badge({ children, variant = "default", className = "" }) {
  const styles =
    variant === "secondary"
      ? "bg-gray-200 text-gray-800 dark:bg-slate-700 dark:text-slate-200"
      : "bg-blue-600 text-white";

  return (
    <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${styles} ${className}`}>
      {children}
    </span>
  );
}
