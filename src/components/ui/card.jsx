// src/components/ui/card.jsx
export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-xl shadow-md bg-white dark:bg-slate-800 ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={`p-4 border-b border-gray-200 dark:border-slate-700 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
  return <h2 className={`text-lg font-bold ${className}`}>{children}</h2>;
}

export function CardContent({ children, className = "" }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}
