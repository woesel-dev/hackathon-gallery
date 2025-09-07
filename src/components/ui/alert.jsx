// src/components/ui/alert.jsx
export function Alert({ children, variant = "default", className = "" }) {
  const styles =
    variant === "destructive"
      ? "bg-red-50 border-red-500 text-red-700 dark:bg-red-900/20 dark:text-red-300"
      : "bg-blue-50 border-blue-500 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300";

  return (
    <div className={`border rounded-lg p-4 ${styles} ${className}`}>
      {children}
    </div>
  );
}

export function AlertDescription({ children }) {
  return <p className="text-sm">{children}</p>;
}
