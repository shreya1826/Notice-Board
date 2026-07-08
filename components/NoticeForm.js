import { useState } from "react";

const CATEGORIES = ["General", "Exam", "Event"];
const PRIORITIES = ["Normal", "Urgent"];

const emptyForm = {
  title: "",
  body: "",
  category: "General",
  priority: "Normal",
  publishDate: new Date().toISOString().slice(0, 10),
  imageUrl: "",
};

export default function NoticeForm({ initialValues, onSubmit, submitLabel }) {
  const [form, setForm] = useState({ ...emptyForm, ...initialValues });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setErrors({});

    // Lightweight client-side check so people get instant feedback.
    // The API route re-validates everything server-side regardless.
    const clientErrors = {};
    if (!form.title.trim()) clientErrors.title = "Title is required.";
    if (!form.body.trim()) clientErrors.body = "Body is required.";
    if (!form.publishDate) clientErrors.publishDate = "Publish date is required.";

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(form);
    } catch (error) {
      setFormError(error.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-sm bg-white p-6 shadow-card sm:p-8"
    >
      {formError && (
        <p className="rounded-sm border border-urgent/30 bg-urgent/5 px-3 py-2 font-body text-sm text-urgent">
          {formError}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className="font-body text-sm font-medium text-ink">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={form.title}
          onChange={update("title")}
          placeholder="e.g. Mid-semester exam schedule released"
          className="rounded-sm border border-ink/15 px-3 py-2 font-body text-sm text-ink outline-none focus:border-ink"
        />
        {errors.title && (
          <span className="font-body text-xs text-urgent">{errors.title}</span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="body" className="font-body text-sm font-medium text-ink">
          Body
        </label>
        <textarea
          id="body"
          rows={5}
          value={form.body}
          onChange={update("body")}
          placeholder="Full details of the notice"
          className="rounded-sm border border-ink/15 px-3 py-2 font-body text-sm text-ink outline-none focus:border-ink"
        />
        {errors.body && (
          <span className="font-body text-xs text-urgent">{errors.body}</span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className="font-body text-sm font-medium text-ink">
            Category
          </label>
          <select
            id="category"
            value={form.category}
            onChange={update("category")}
            className="rounded-sm border border-ink/15 px-3 py-2 font-body text-sm text-ink outline-none focus:border-ink"
          >
            {CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="priority" className="font-body text-sm font-medium text-ink">
            Priority
          </label>
          <select
            id="priority"
            value={form.priority}
            onChange={update("priority")}
            className="rounded-sm border border-ink/15 px-3 py-2 font-body text-sm text-ink outline-none focus:border-ink"
          >
            {PRIORITIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="publishDate" className="font-body text-sm font-medium text-ink">
            Publish date
          </label>
          <input
            id="publishDate"
            type="date"
            value={form.publishDate ? form.publishDate.slice(0, 10) : ""}
            onChange={update("publishDate")}
            className="rounded-sm border border-ink/15 px-3 py-2 font-body text-sm text-ink outline-none focus:border-ink"
          />
          {errors.publishDate && (
            <span className="font-body text-xs text-urgent">
              {errors.publishDate}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="imageUrl" className="font-body text-sm font-medium text-ink">
            Image URL <span className="text-ink/40">(optional)</span>
          </label>
          <input
            id="imageUrl"
            type="url"
            value={form.imageUrl || ""}
            onChange={update("imageUrl")}
            placeholder="https://..."
            className="rounded-sm border border-ink/15 px-3 py-2 font-body text-sm text-ink outline-none focus:border-ink"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 rounded-sm bg-ink px-4 py-2.5 font-body text-sm font-semibold text-white transition hover:bg-ink-light disabled:opacity-60"
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
