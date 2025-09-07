import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

export function DropdownMenu({ children }) {
  return <div className="relative inline-block text-left">{children}</div>;
}

export function DropdownMenuTrigger({ asChild, children }) {
  return React.cloneElement(children, {
    "data-dropdown-trigger": true,
  });
}

export function DropdownMenuContent({ align = "start", children }) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef(null);

  React.useEffect(() => {
    const trigger = document.querySelector("[data-dropdown-trigger]");
    if (!trigger) return;

    const toggle = () => setOpen((prev) => !prev);
    trigger.addEventListener("click", toggle);
    return () => trigger.removeEventListener("click", toggle);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -5 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -5 }}
          transition={{ duration: 0.15 }}
          className={`absolute mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50 ${
            align === "end" ? "right-0" : "left-0"
          }`}
        >
          <div className="py-1">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function DropdownMenuItem({ onClick, className = "", children }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${className}`}
    >
      {children}
    </button>
  );
}
