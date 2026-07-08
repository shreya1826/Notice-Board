import { useState } from "react";
import ConfirmDialog from "./ConfirmDialog";

const CATEGORY_STYLES = {
  Exam: { bar: "bg-exam", pin: "bg-exam", label: "text-exam" },
  Event: { bar: "bg-event", pin: "bg-event", label: "text-event" },
  General: { bar: "bg-general", pin: "bg-general", label: "text-general" },
};

function formatDate(value) {
  try {
    return new Date(value).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return value;
  }
}

export default function NoticeCard({ notice, onEdit, onDelete }) {
  const styles = CATEGORY_STYLES[notice.category] || CATEGORY_STYLES.General;
  const isUrgent = notice.priority === "Urgent";
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleConfirmDelete = () => {
    setConfirmOpen(false);
    onDelete(notice.id);
  };

  return (
    <article
      className={`relative flex flex-col rounded-sm bg-white shadow-card border-l-4 ${styles.bar} ${
        isUrgent ? "ring-1 ring-urgent/30" : ""
      }`}
    >
      {/* Pin marker - encodes category at a glance */}
      <span
        className={`absolute -top-2 left-4 h-4 w-4 rounded-full ${styles.pin} shadow-pin border-2 border-white`}
        aria-hidden="true"
      />

      {isUrgent && (
        <span
          className="absolute -top-3 -right-3 rotate-6 rounded-sm bg-urgent px-2.5 py-1 text-xs font-display font-bold tracking-wide text-white shadow-pin"
          role="status"
        >
          URGENT
        </span>
      )}

      {notice.imageUrl && (
        <img
          src={notice.imageUrl}
          alt=""
          className="h-40 w-full rounded-t-sm object-cover"
        />
      )}

      <div className="flex flex-1 flex-col gap-3 p-5 pt-6">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-body text-xs font-semibold uppercase tracking-wider ${styles.label}`}
          >
            {notice.category}
          </span>
          <span className="font-body text-xs text-ink/50">
            {formatDate(notice.publishDate)}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-ink">
          {notice.title}
        </h3>

        <p className="whitespace-pre-line font-body text-sm leading-relaxed text-ink/80 line-clamp-5">
          {notice.body}
        </p>

        <div className="mt-auto flex gap-2 pt-3">
          <button
            type="button"
            onClick={() => onEdit(notice.id)}
            className="flex-1 rounded-sm border border-ink/15 px-3 py-2 font-body text-sm font-medium text-ink transition hover:bg-ink hover:text-white"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="flex-1 rounded-sm border border-urgent/30 px-3 py-2 font-body text-sm font-medium text-urgent transition hover:bg-urgent hover:text-white"
          >
            Delete
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this notice?"
        message={`"${notice.title}" will be permanently removed. This can't be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </article>
  );
}