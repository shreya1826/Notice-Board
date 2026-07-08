import { useEffect } from "react";

export default function Toast({ open, message, onClose }) {
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 top-6 z-50 flex justify-center px-4"
    >
      <div className="flex items-center gap-3 rounded-sm bg-ink px-5 py-3 shadow-card">
        <span className="h-2 w-2 shrink-0 rounded-full bg-event" aria-hidden="true" />
        <p className="font-body text-sm font-medium text-white">{message}</p>
      </div>
    </div>
  );
}