import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import NoticeForm from "../components/NoticeForm";

export default function NoticeFormPage() {
  const router = useRouter();
  const { id } = router.query;
  const isEditMode = Boolean(id);

  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(isEditMode);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!router.isReady) return;

    if (!isEditMode) {
      setInitialValues({});
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetch(`/api/notices/${id}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Notice not found.");
        return response.json();
      })
      .then((notice) => {
        if (cancelled) return;
        setInitialValues(notice);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(err.message);
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [router.isReady, id, isEditMode]);

  const handleSubmit = async (values) => {
    const response = await fetch(
      isEditMode ? `/api/notices/${id}` : "/api/notices",
      {
        method: isEditMode ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      }
    );

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload.message || "Could not save the notice.");
    }

    router.push(`/?status=${isEditMode ? "updated" : "created"}`);
  };

  return (
    <>
      <Head>
        <title>{isEditMode ? "Edit notice" : "Post a notice"} · Notice Board</title>
      </Head>

      <header className="border-b-4 border-ink bg-paper">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-8">
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
              Campus bulletin
            </p>
            <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {isEditMode ? "Edit notice" : "Post a notice"}
            </h1>
          </div>
          <Link
            href="/"
            className="font-body text-sm font-medium text-ink/60 hover:text-ink"
          >
            ← Back to board
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        {loading ? (
          <p className="font-body text-sm text-ink/60">Loading...</p>
        ) : loadError ? (
          <p className="rounded-sm border border-urgent/30 bg-urgent/5 px-4 py-3 font-body text-sm text-urgent">
            {loadError}
          </p>
        ) : (
          <NoticeForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            submitLabel={isEditMode ? "Save changes" : "Post notice"}
          />
        )}
      </main>
    </>
  );
}
