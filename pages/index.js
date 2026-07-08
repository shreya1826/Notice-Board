import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import NoticeCard from "../components/NoticeCard";
import Toast from "../components/Toast";

export default function Home() {
const [notices, setNotices] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [toast, setToast] = useState("");

  const loadNotices = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/notices");
      if (!response.ok) throw new Error("Could not load notices.");
      const data = await response.json();
      setNotices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  loadNotices();

  const params = new URLSearchParams(window.location.search);
  const status = params.get("status");

  if (status === "created") setToast("Notice added successfully.");
  if (status === "updated") setToast("Notice edited successfully.");

  if (status) {
    window.history.replaceState({}, "", "/");
  }
}, []);

const handleDelete = async (id) => {
  const previous = notices;
  setNotices((current) => current.filter((notice) => notice.id !== id));
  try {
    const response = await fetch(`/api/notices/${id}`, { method: "DELETE" });
    if (!response.ok && response.status !== 204) {
      throw new Error("Could not delete notice.");
    }
    setToast("Notice deleted successfully.");
  } catch (err) {
    setError(err.message);
    setNotices(previous);
  }
};

  return (
    <>
    <Toast open={Boolean(toast)} message={toast} onClose={() => setToast("")} />
      <Head>
        <title>Notice Board</title>
        <meta
          name="description"
          content="Campus notice board for exams, events, and general announcements."
        />
      </Head>

      <header className="border-b-4 border-ink bg-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
              Campus bulletin
            </p>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Notice Board
            </h1>
          </div>
          <Link
            href="/notice-form"
            className="inline-flex w-fit items-center gap-2 rounded-sm bg-ink px-4 py-2.5 font-body text-sm font-semibold text-white transition hover:bg-ink-light"
          >
            + Post a notice
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {error && (
          <p className="mb-6 rounded-sm border border-urgent/30 bg-urgent/5 px-4 py-3 font-body text-sm text-urgent">
            {error}
          </p>
        )}

        {loading ? (
          <p className="font-body text-sm text-ink/60">Loading notices...</p>
        ) : notices.length === 0 ? (
          <div className="rounded-sm border border-dashed border-ink/20 bg-white/60 px-6 py-16 text-center">
            <p className="font-display text-lg font-bold text-ink">
              The board is empty
            </p>
            <p className="mt-1 font-body text-sm text-ink/60">
              Post the first notice to get things started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {notices.map((notice) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                onEdit={(id) => (window.location.href = `/notice-form?id=${id}`)}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
