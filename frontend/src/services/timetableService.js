import { USE_MOCK } from "./dataSource";
import {
  mockTimetable,
  mockConflicts,
  mockStats,
  mockClasses,
  mockBuildings,
  mockTimeSlots,
  mockGeneralSettings,
  mockTeachers,
  mockRooms,
} from "./mock/mockData";

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

/* ── Timetable entries ────────────────────────────────── */
export const fetchTimetable = async (classId, buildingId) => {
  try {
    if (USE_MOCK) {
      await delay();
      return mockTimetable.filter(
        (e) =>
          e.classId === classId &&
          (!buildingId || buildingId === "all" || e.building === buildingId)
      );
    }
    const { getClassTimetable } = await import("../api/Api.jsx");
    return (await getClassTimetable(classId)) || [];
  } catch (err) {
    console.error("fetchTimetable:", err);
    return [];
  }
};

/* ── Conflicts ────────────────────────────────────────── */
export const fetchConflicts = async (classId) => {
  try {
    if (USE_MOCK) { await delay(200); return mockConflicts; }
    const { getTimetableConflicts } = await import("../api/Api.jsx");
    return (await getTimetableConflicts(classId)) || [];
  } catch (err) {
    console.error("fetchConflicts:", err);
    return [];
  }
};

/* ── Stats ────────────────────────────────────────────── */
export const fetchStats = async () => {
  await delay(100);
  return mockStats;
};

/* ── General Settings ─────────────────────────────────── */
export const fetchGeneralSettings = async () => {
  try {
    if (USE_MOCK) { await delay(200); return mockGeneralSettings; }
    const { getGeneralSettings } = await import("../api/Api.jsx");
    return (await getGeneralSettings()) || mockGeneralSettings;
  } catch (err) {
    console.error("fetchGeneralSettings:", err);
    return mockGeneralSettings;
  }
};

/* ── Classes list ─────────────────────────────────────── */
export const fetchClasses = async () => {
  try {
    if (USE_MOCK) { await delay(200); return mockClasses; }
    const { getClasses } = await import("../api/Api.jsx");
    return (await getClasses()) || mockClasses;
  } catch (err) {
    console.error("fetchClasses:", err);
    return mockClasses;
  }
};

/* ── Buildings list ───────────────────────────────────── */
export const fetchBuildings = async () => {
  try {
    if (USE_MOCK) { await delay(200); return mockBuildings; }
    const { getBuildings } = await import("../api/Api.jsx");
    return (await getBuildings()) || mockBuildings;
  } catch (err) {
    console.error("fetchBuildings:", err);
    return mockBuildings;
  }
};

/* ── Time slots ───────────────────────────────────────── */
export const fetchTimeSlots = async () => {
  try {
    if (USE_MOCK) { await delay(100); return mockTimeSlots; }
    const { getTimeSlots } = await import("../api/Api.jsx");
    return (await getTimeSlots()) || mockTimeSlots;
  } catch (err) {
    console.error("fetchTimeSlots:", err);
    return mockTimeSlots;
  }
};

/* ── Teachers list ────────────────────────────────────── */
export const fetchTeachers = async () => {
  try {
    if (USE_MOCK) { await delay(150); return mockTeachers; }
    const { getTeachers } = await import("../api/Api.jsx");
    return (await getTeachers()) || mockTeachers;
  } catch (err) {
    console.error("fetchTeachers:", err);
    return mockTeachers;
  }
};

/* ── Rooms list ───────────────────────────────────────── */
export const fetchRooms = async () => {
  try {
    if (USE_MOCK) { await delay(150); return mockRooms; }
    const { getRooms } = await import("../api/Api.jsx");
    return (await getRooms()) || mockRooms;
  } catch (err) {
    console.error("fetchRooms:", err);
    return mockRooms;
  }
};

/* ── Timetable by Teacher ─────────────────────────────── */
export const fetchTimetableByTeacher = async (teacherId) => {
  try {
    if (USE_MOCK) {
      await delay(400);
      return mockTimetable.filter((e) => e.teacherId === teacherId);
    }
    const { getTeacherTimetable } = await import("../api/Api.jsx");
    return (await getTeacherTimetable(teacherId)) || [];
  } catch (err) {
    console.error("fetchTimetableByTeacher:", err);
    return [];
  }
};

/* ── Timetable by Room ────────────────────────────────── */
export const fetchTimetableByRoom = async (roomId) => {
  try {
    if (USE_MOCK) {
      await delay(400);
      return mockTimetable.filter((e) => e.room === roomId);
    }
    const { getRoomTimetable } = await import("../api/Api.jsx");
    return (await getRoomTimetable(roomId)) || [];
  } catch (err) {
    console.error("fetchTimetableByRoom:", err);
    return [];
  }
};