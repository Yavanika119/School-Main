/**
 * notificationsService.js
 * Handles all student notification API calls.
 * USE_MOCK=true  → simulated delay + in-memory responses (dev/demo)
 * USE_MOCK=false → real REST endpoints
 */
import { USE_MOCK } from "./dataSource";
import { mockStudentNotifications } from "./mock/mockData";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/* ─────────────────────────────────────────────────────────────
   GET  /api/notifications?studentId=&sort=latest
   Returns the full notification list sorted newest-first.
   Unread items are always placed before read ones.
   ───────────────────────────────────────────────────────────── */
export const fetchNotifications = async (studentId) => {
  try {
    if (USE_MOCK) {
      await delay(650);
      // Sort: unread first, then by insertion order (index acts as recency)
      return [...mockStudentNotifications].sort((a, b) => {
        if (a.read !== b.read) return a.read ? 1 : -1; // unread first
        return 0; // preserve original (newest-first) order within each group
      });
    }

    const res = await fetch(`/api/notifications?studentId=${studentId}&sort=latest`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("fetchNotifications:", err);
    throw err;
  }
};

/* ─────────────────────────────────────────────────────────────
   PATCH  /api/notifications/:id
   Toggles read status. Returns the updated notification.
   ───────────────────────────────────────────────────────────── */
export const markNotificationRead = async (id, read) => {
  try {
    if (USE_MOCK) {
      await delay(220);
      console.log(`[Mock API] PATCH /api/notifications/${id} →`, { read });
      return { success: true, id, read };
    }

    const res = await fetch(`/api/notifications/${id}`, {
      method:  "PATCH",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ read }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("markNotificationRead:", err);
    throw err;
  }
};

/* ─────────────────────────────────────────────────────────────
   POST  /api/notifications/mark-all-read
   Marks every notification for the student as read.
   ───────────────────────────────────────────────────────────── */
export const markAllNotificationsRead = async (studentId) => {
  try {
    if (USE_MOCK) {
      await delay(450);
      console.log(`[Mock API] POST /api/notifications/mark-all-read →`, { studentId });
      return { success: true, studentId };
    }

    const res = await fetch("/api/notifications/mark-all-read", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ studentId }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("markAllNotificationsRead:", err);
    throw err;
  }
};

/* ─────────────────────────────────────────────────────────────
   DELETE  /api/notifications/:id
   Permanently removes a notification for the student.
   ───────────────────────────────────────────────────────────── */
export const deleteNotification = async (id) => {
  try {
    if (USE_MOCK) {
      await delay(280);
      console.log(`[Mock API] DELETE /api/notifications/${id}`);
      return { success: true, id };
    }

    const res = await fetch(`/api/notifications/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("deleteNotification:", err);
    throw err;
  }
};
