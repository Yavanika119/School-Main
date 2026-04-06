import { useState, useEffect, useRef } from "react";
import useTimetable from "../hooks/useTimetable";
import TimetableGrid from "../components/TimetableGrid";
import TimetableFilters from "../components/TimetableFilters";
import TimetableConfigModal from "../components/TimetableConfigModal";
import AddClass from "../components/AddClass";
import Loader from "../../../shared/Loader";

/* ── SVG icon helper ─────────────────────────────────────── */
const Icon = ({ d, size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/* ── Conflict alert ──────────────────────────────────────── */
const ConflictAlert = ({ conflicts }) => {
  if (!conflicts?.length) return null;
  return (
    <div className="tt-conflict-alert">
      <div className="tt-conflict-icon">
        <Icon d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" size={18} />
      </div>
      <div>
        <div className="tt-conflict-title">Scheduling Conflict Detected</div>
        {conflicts.map((c) => (
          <div key={c.id} className="tt-conflict-desc">
            {c.teacherName} is already assigned to &lsquo;{c.conflictClass}&rsquo; during {c.day} {c.time}.
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Stats panel ─────────────────────────────────────────── */
const StatsPanel = ({ stats }) => {
  if (!stats) return null;
  const pct = Math.min(100, Math.round((stats.totalHoursScheduled / stats.totalHoursRequired) * 100));
  return (
    <div className="tt-stats-panel">
      <div className="tt-stats-label">Stats</div>
      <div className="tt-stats-row">
        <span className="tt-stats-key">Total Hours</span>
        <span className="tt-stats-val">{stats.totalHoursScheduled} / {stats.totalHoursRequired}</span>
      </div>
      <div className="tt-stats-bar-bg">
        <div className="tt-stats-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8, textAlign: "right" }}>
        {pct}% scheduled
      </div>
    </div>
  );
};

/* ── Export Dropdown ─────────────────────────────────────── */
const ExportMenu = ({ entries, timeSlots, activeView, onClose }) => {
  const DAYS_KEYS   = ["MON","TUE","WED","THU","FRI","SAT"];
  const DAYS_LABELS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  const handleCSV = () => {
    const rows = [["Time", ...DAYS_LABELS]];
    timeSlots.forEach((slot) => {
      if (slot.type === "break") {
        rows.push([slot.breakLabel || "BREAK", "", "", "", "", "", ""]);
      } else {
        const row = [slot.label];
        DAYS_KEYS.forEach((dk) => {
          const e = entries.find((en) => en.day === dk && en.start === slot.start);
          row.push(e ? `${e.subject} (${e.teacher}) ${e.room}` : "");
        });
        rows.push(row);
      }
    });
    const csv  = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `timetable-${activeView.replace(/ /g, "-").toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onClose();
  };

  const handlePDF = () => { window.print(); onClose(); };

  return (
    <div className="tt-export-menu">
      <button className="tt-export-item" onClick={handlePDF}>
        <Icon d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" size={14} />
        Export as PDF
      </button>
      <button className="tt-export-item" onClick={handleCSV}>
        <Icon d="M9 17v-2m3 2v-4m3 4v-6M4 3h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1z" size={14} />
        Export as Excel / CSV
      </button>
    </div>
  );
};

/* ── MAIN PAGE ───────────────────────────────────────────── */
const Timetable = () => {
  /* View state */
  const [activeView,  setActiveView]  = useState("Class View");
  /* Class View filters */
  const [classId,     setClassId]     = useState("cls-uuid-10A");
  const [buildingId,  setBuildingId]  = useState("bld-main");
  /* Teacher View filter */
  const [teacherId,   setTeacherId]   = useState("t-001");
  /* Room View filter */
  const [roomId,      setRoomId]      = useState("Room 402");
  /* Modals */
  const [showConfig,   setShowConfig]   = useState(false);
  const [showExport,   setShowExport]   = useState(false);
  const [isAddOpen,    setIsAddOpen]    = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  /* Locally-added entries (not yet persisted to API) */
  const [localEntries, setLocalEntries] = useState([]);

  const exportRef = useRef(null);

  /* Close export menu on outside click */
  useEffect(() => {
    if (!showExport) return;
    const handler = (e) => { if (exportRef.current && !exportRef.current.contains(e.target)) setShowExport(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showExport]);

  const { entries, conflicts, stats, classes, buildings, teachers, rooms, timeSlots, loading } =
    useTimetable(activeView, classId, buildingId, teacherId, roomId);

  /* Open Add-Class modal — pre-pass the clicked slot */
  const handleAddClick = (day, slot) => {
    setSelectedSlot({ day, start: slot.start, label: slot.label });
    setIsAddOpen(true);
  };

  /* Build a grid-ready entry from the AddClass form output and add it locally */
  const handleSave = (data) => {
    const newEntry = {
      id:          `local-${Date.now()}`,
      classId:     data.classId,
      className:   data.className,
      building:    buildingId,
      day:         data.day,
      start:       data.start,
      end:         data.end,
      subject:     data.subject,
      teacher:     data.teacher,
      teacherId:   data.teacherId,
      room:        data.room,
      hasConflict: data.hasConflict || false,
      conflictMsg: data.hasConflict ? "TEACHER CONFLICT" : null,
    };
    setLocalEntries((prev) => [...prev, newEntry]);
    setIsAddOpen(false);
  };

  /* Filter localEntries to match the active view so they appear in the right grid */
  const filteredLocal = localEntries.filter((e) => {
    if (activeView === "Teacher View") return e.teacherId === teacherId;
    if (activeView === "Room View")    return e.room === roomId;
    return e.classId === classId; // Class View
  });

  /* Merge API entries with locally-added ones for the grid */
  const allEntries = [...entries, ...filteredLocal];

  return (
    <div>
      {/* ── HEADER ── */}
      <div className="tt-page-header">
        <div>
          <h1 className="tt-page-title">Timetable Editor</h1>
          <p className="tt-page-subtitle">Design and optimize classroom schedules efficiently.</p>
        </div>

        <div className="tt-header-actions">
          {/* Export button + dropdown */}
          <div className="tt-export-wrap" ref={exportRef}>
            <button className="btn btn-outlined" onClick={() => setShowExport((p) => !p)}>
              <Icon d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              Export
              <Icon d="M6 9l6 6 6-6" size={12} />
            </button>
            {showExport && (
              <ExportMenu
                entries={entries}
                timeSlots={timeSlots}
                activeView={activeView}
                onClose={() => setShowExport(false)}
              />
            )}
          </div>

          <button className="btn btn-primary" onClick={() => setShowConfig(true)}>
            <Icon d="M13 10V3L4 14h7v7l9-11h-7z" />
            Generate Timetable
          </button>
        </div>
      </div>

      {/* ── FILTERS ── */}
      <TimetableFilters
        activeView={activeView}    setActiveView={setActiveView}
        classId={classId}          setClassId={setClassId}
        buildingId={buildingId}    setBuildingId={setBuildingId}
        teacherId={teacherId}      setTeacherId={setTeacherId}
        roomId={roomId}            setRoomId={setRoomId}
        classes={classes}          buildings={buildings}
        teachers={teachers}        rooms={rooms}
      />

      {/* ── GRID ── */}
      {loading ? (
        <Loader text="Loading timetable…" />
      ) : (
        <TimetableGrid
          data={allEntries}
          timeSlots={timeSlots}
          onAddClick={handleAddClick}
          activeView={activeView}
        />
      )}

      {/* ── FOOTER ── */}
      {!loading && (
        <div className="tt-bottom-section">
          <ConflictAlert conflicts={conflicts} />
          <StatsPanel stats={stats} />
        </div>
      )}

      {/* ── GENERATE TIMETABLE MODAL ── */}
      {showConfig && (
        <TimetableConfigModal
          onClose={() => setShowConfig(false)}
          classId={classId}
          classes={classes}
        />
      )}

      {/* ── ADD CLASS MODAL ── */}
      <AddClass
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSave={handleSave}
        selectedSlot={selectedSlot}
        defaultClassId={classId}
      />
    </div>
  );
};

export default Timetable;