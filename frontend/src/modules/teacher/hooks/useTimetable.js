import { useEffect, useState, useCallback } from "react";
import {
  fetchTimetable,
  fetchTimetableByTeacher,
  fetchTimetableByRoom,
  fetchConflicts,
  fetchStats,
  fetchClasses,
  fetchBuildings,
  fetchTimeSlots,
  fetchTeachers,
  fetchRooms,
} from "../../../services/timetableService";

/**
 * useTimetable — supports Class View, Teacher View, Room View.
 * @param {string} activeView   — "Class View" | "Teacher View" | "Room View"
 * @param {string} classId      — used in Class View
 * @param {string} buildingId   — building filter for Class View
 * @param {string} teacherId    — used in Teacher View
 * @param {string} roomId       — used in Room View
 */
const useTimetable = (activeView, classId, buildingId, teacherId, roomId) => {
  const [entries,   setEntries]   = useState([]);
  const [conflicts, setConflicts] = useState([]);
  const [stats,     setStats]     = useState(null);
  const [classes,   setClasses]   = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [teachers,  setTeachers]  = useState([]);
  const [rooms,     setRooms]     = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [loading,   setLoading]   = useState(true);

  /* Load static dropdown data once */
  useEffect(() => {
    Promise.all([
      fetchClasses(),
      fetchBuildings(),
      fetchTimeSlots(),
      fetchTeachers(),
      fetchRooms(),
    ]).then(([cls, bld, ts, tchs, rms]) => {
      setClasses(cls);
      setBuildings(bld);
      setTimeSlots(ts);
      setTeachers(tchs);
      setRooms(rms);
    });
  }, []);

  /* Reload timetable when view / filter changes */
  const load = useCallback(async () => {
    setLoading(true);
    let ent = [];

    if (activeView === "Teacher View") {
      if (teacherId) ent = await fetchTimetableByTeacher(teacherId);
    } else if (activeView === "Room View") {
      if (roomId) ent = await fetchTimetableByRoom(roomId);
    } else {
      // Class View (default)
      if (classId) ent = await fetchTimetable(classId, buildingId);
    }

    const [conf, st] = await Promise.all([
      fetchConflicts(classId),
      fetchStats(),
    ]);

    setEntries(ent);
    setConflicts(conf);
    setStats(st);
    setLoading(false);
  }, [activeView, classId, buildingId, teacherId, roomId]);

  useEffect(() => { load(); }, [load]);

  return {
    entries, conflicts, stats,
    classes, buildings, teachers, rooms,
    timeSlots, loading,
    reload: load,
  };
};

export default useTimetable;