/**
 * attendanceService.js
 * Handles all attendance-related API calls.
 * Switches between mock (dev) and real API (prod) via USE_MOCK flag.
 */
import { USE_MOCK } from "./dataSource";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/* ─────────────────────────────────────────────────────────────
   POST  /api/attendance
   Payload: { classId, date, records: { [studentId]: "present"|"absent"|"late" } }
   ───────────────────────────────────────────────────────────── */
export const saveAttendance = async ({ classId, date, records }) => {
  try {
    if (USE_MOCK) {
      // Simulate network latency
      await delay(900);

      // Simulate occasional server error (1-in-10) for testing error path
      // if (Math.random() < 0.1) throw new Error("Server error (mock)");

      console.log("[Mock API] POST /api/attendance →", { classId, date, records });
      return {
        success: true,
        message: "Attendance saved successfully.",
        savedAt: new Date().toISOString(),
        classId,
        date,
      };
    }

    // ── Real API call ──────────────────────────────────────────
    const res = await fetch("/api/attendance", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ classId, date, records }),
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.message || `HTTP ${res.status}: Failed to save attendance.`);
    }

    return await res.json();
  } catch (err) {
    console.error("saveAttendance:", err);
    throw err;
  }
};

/* ─────────────────────────────────────────────────────────────
   GET  /api/attendance?classId=&date=
   Returns previously saved attendance record for a date.
   ───────────────────────────────────────────────────────────── */
export const fetchAttendanceRecord = async ({ classId, date }) => {
  try {
    if (USE_MOCK) {
      await delay(400);
      const { mockAttendanceHistory } = await import("./mock/mockData");
      return mockAttendanceHistory[date] || null;
    }

    const res = await fetch(`/api/attendance?classId=${classId}&date=${date}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("fetchAttendanceRecord:", err);
    return null;
  }
};
