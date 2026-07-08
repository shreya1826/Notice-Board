import { prisma } from "../../../lib/prisma";

const ALLOWED_CATEGORIES = ["Exam", "Event", "General"];
const ALLOWED_PRIORITIES = ["Normal", "Urgent"];

function validateNoticePayload(body) {
  const errors = {};

  if (!body.title || typeof body.title !== "string" || !body.title.trim()) {
    errors.title = "Title is required.";
  }

  if (!body.body || typeof body.body !== "string" || !body.body.trim()) {
    errors.body = "Body is required.";
  }

  if (!body.publishDate || Number.isNaN(Date.parse(body.publishDate))) {
    errors.publishDate = "A valid publish date is required.";
  }

  if (body.category && !ALLOWED_CATEGORIES.includes(body.category)) {
    errors.category = "Category must be Exam, Event, or General.";
  }

  if (body.priority && !ALLOWED_PRIORITIES.includes(body.priority)) {
    errors.priority = "Priority must be Normal or Urgent.";
  }

  return errors;
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      // Urgent notices must always appear above Normal notices, and the
      // ordering must happen inside Prisma (not by sorting in the browser).
      // We run two Prisma queries -- one per priority tier, each ordered by
      // publishDate via `orderBy` -- and concatenate the already-ordered
      // results. No array.sort() is used on the client or server.
      const [urgentNotices, normalNotices] = await Promise.all([
        prisma.notice.findMany({
          where: { priority: "Urgent" },
          orderBy: { publishDate: "desc" },
        }),
        prisma.notice.findMany({
          where: { priority: "Normal" },
          orderBy: { publishDate: "desc" },
        }),
      ]);

      return res.status(200).json([...urgentNotices, ...normalNotices]);
    } catch (error) {
      console.error("GET /api/notices failed:", error);
      return res.status(500).json({ message: "Could not load notices." });
    }
  }

  if (req.method === "POST") {
    const errors = validateNoticePayload(req.body || {});

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation failed.", errors });
    }

    try {
      const notice = await prisma.notice.create({
        data: {
          title: req.body.title.trim(),
          body: req.body.body.trim(),
          category: req.body.category || "General",
          priority: req.body.priority || "Normal",
          publishDate: new Date(req.body.publishDate),
          imageUrl: req.body.imageUrl ? req.body.imageUrl.trim() : null,
        },
      });

      return res.status(201).json(notice);
    } catch (error) {
      console.error("POST /api/notices failed:", error);
      return res.status(500).json({ message: "Could not create notice." });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ message: `Method ${req.method} not allowed.` });
}
