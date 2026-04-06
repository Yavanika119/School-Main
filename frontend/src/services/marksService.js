/**
 * marksService.js
 * Handles Save Draft and Publish operations for the Marks Entry module.
 * Switches between mock (dev) and real API (prod) via USE_MOCK flag.
 */
import { USE_MOCK } from "./dataSource";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/* ─────────────────────────────────────────────────────────────
   PUT  /api/marks/:examId/draft
   Saves marks with status="draft" — does NOT notify students.
   Payload: { examId, entries: [{ studentId, marks, grade }] }
   ───────────────────────────────────────────────────────────── */
export const saveDraftMarks = async ({ examId, entries }) => {
  try {
    if (USE_MOCK) {
      await delay(800);
      console.log("[Mock API] PUT /api/marks/" + examId + "/draft →", entries);
      return {
        success: true,
        status:  "draft",
        message: "Draft saved. Marks are not visible to students yet.",
        examId,
        savedAt: new Date().toISOString(),
      };
    }

    // ── Real API call ──────────────────────────────────────────
    const res = await fetch(`/api/marks/${examId}/draft`, {
      method:  "PUT",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ entries }),
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.message || `HTTP ${res.status}: Failed to save draft.`);
    }

    return await res.json();
  } catch (err) {
    console.error("saveDraftMarks:", err);
    throw err;
  }
};

/* ─────────────────────────────────────────────────────────────
   PUT  /api/marks/:examId/publish
   Saves marks with status="published" — students can see results.
   Payload: { examId, entries: [{ studentId, marks, grade }] }
   ───────────────────────────────────────────────────────────── */
export const publishMarks = async ({ examId, entries }) => {
  try {
    if (USE_MOCK) {
      await delay(1100);
      console.log("[Mock API] PUT /api/marks/" + examId + "/publish →", entries);
      return {
        success: true,
        status:  "published",
        message: "Marks published. Students and parents have been notified.",
        examId,
        publishedAt: new Date().toISOString(),
      };
    }

    // ── Real API call ──────────────────────────────────────────
    const res = await fetch(`/api/marks/${examId}/publish`, {
      method:  "PUT",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ entries, published: true }),
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.message || `HTTP ${res.status}: Failed to publish marks.`);
    }

    return await res.json();
  } catch (err) {
    console.error("publishMarks:", err);
    throw err;
  }
};
