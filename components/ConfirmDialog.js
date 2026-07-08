import { useEffect, useRef } from "react";

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}) {
  const confirmButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    confirmButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4"
      role="presentation"
      onClick={onCancel}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-sm rounded-sm bg-white p-6 shadow-card"
      >
        <p
          id="confirm-dialog-title"
          className="font-display text-lg font-bold text-ink"
        >
          {title}
        </p>
        <p
          id="confirm-dialog-message"
          className="mt-2 font-body text-sm leading-relaxed text-ink/70"
        >
          {message}
        </p>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-sm border border-ink/15 px-3 py-2 font-body text-sm font-medium text-ink transition hover:bg-ink hover:text-white"
          >
            {cancelLabel}
          </button>
          <button
            ref={confirmButtonRef}
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-sm bg-urgent px-3 py-2 font-body text-sm font-semibold text-white transition hover:bg-urgent/90"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}