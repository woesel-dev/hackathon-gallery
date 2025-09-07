// src/components/ui/select.jsx
import { useState } from "react";

export function Select({ value, onValueChange, children }) {
  return <div className="relative">{children({ value, onValueChange })}</div>;
}

export function SelectTrigger({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`w-full flex items-center justify-between px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-700 ${className}`}
    >
      {children}
    </button>
  );
}

export function SelectValue({ placeholder }) {
  return <span className="text-gray-500">{placeholder}</span>;
}

export function SelectContent({ children }) {
  return <div className="absolute mt-2 w-full bg-white dark:bg-slate-800 border rounded-lg shadow">{children}</div>;
}

export function SelectItem({ value, onSelect, children }) {
  return (
    <div
      onClick={() => onSelect(value)}
      className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
    >
      {children}
    </div>
  );
}
