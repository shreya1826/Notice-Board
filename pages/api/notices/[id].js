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
  const { id } = req.query;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ message: "A notice id is required." });
  }

  if (req.method === "GET") {
    try {
      const notice = await prisma.notice.findUnique({ where: { id } });
      if (!notice) {
        return res.status(404).json({ message: "Notice not found." });
      }
      return res.status(200).json(notice);
    } catch (error) {
      console.error(`GET /api/notices/${id} failed:`, error);
      return res.status(500).json({ message: "Could not load notice." });
    }
  }

  if (req.method === "PUT" || req.method === "PATCH") {
    const errors = validateNoticePayload(req.body || {});

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation failed.", errors });
    }

    try {
      const notice = await prisma.notice.update({
        where: { id },
        data: {
          title: req.body.title.trim(),
          body: req.body.body.trim(),
          category: req.body.category || "General",
          priority: req.body.priority || "Normal",
          publishDate: new Date(req.body.publishDate),
          imageUrl: req.body.imageUrl ? req.body.imageUrl.trim() : null,
        },
      });

      return res.status(200).json(notice);
    } catch (error) {
      if (error.code === "P2025") {
        return res.status(404).json({ message: "Notice not found." });
      }
      console.error(`PUT /api/notices/${id} failed:`, error);
      return res.status(500).json({ message: "Could not update notice." });
    }
  }

  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({ where: { id } });
      return res.status(204).end();
    } catch (error) {
      if (error.code === "P2025") {
        return res.status(404).json({ message: "Notice not found." });
      }
      console.error(`DELETE /api/notices/${id} failed:`, error);
      return res.status(500).json({ message: "Could not delete notice." });
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "PATCH", "DELETE"]);
  return res.status(405).json({ message: `Method ${req.method} not allowed.` });
}
