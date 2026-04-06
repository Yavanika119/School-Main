import { useState } from "react";
import { mockTeachers, mockSubjects } from "../../../services/mock/mockData";

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/* ── Small SVG icons ───────────────────────────────────── */
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
  </svg>
);

/* ── Section wrapper ───────────────────────────────────── */
const Section = ({ icon, title, action, children }) => (
  <div className="cfg-section">
    <div className="cfg-section-header">
      <span className="cfg-section-title">{icon} {title}</span>
      {action}
    </div>
    {children}
  </div>
);

/* ── Day toggle row ────────────────────────────────────── */
const DayRow = ({ selected, onToggle }) => (
  <div className="cfg-day-row">
    {WEEK_DAYS.map((d) => (
      <button
        key={d} type="button"
        className={`cfg-day-btn${selected.includes(d) ? " active" : ""}`}
        onClick={() => onToggle(d)}
      >{d}</button>
    ))}
  </div>
);

/* ── MAIN COMPONENT ────────────────────────────────────── */
const TimetableConfigModal = ({ onClose, classId, classes }) => {
  /* School Timing */
  const [timing, setTiming] = useState({
    startTime: "09:00", endTime: "16:00",
    lunchStart: "12:00", lunchEnd: "13:00",
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  });

  /* Class Assignment */
  const [selectedClass, setSelectedClass] = useState(classId || "");
  const [classTeacher, setClassTeacher] = useState("");

  /* Subject–Teacher Mappings */
  const [mappings, setMappings] = useState([
    { id: 1, subject: "", teacherId: "" },
  ]);

  /* Break Management */
  const [scheduledBreaks, setScheduledBreaks] = useState([
    { id: "b-lunch", name: "Lunch Break", start: "12:00", end: "13:00", days: WEEK_DAYS },
  ]);
  const [newBreak, setNewBreak] = useState({ name: "", start: "", end: "", days: [] });

  /* Errors */
  const [errors, setErrors] = useState({});

  /* Helpers */
  const toggleDay = (day) =>
    setTiming((p) => ({
      ...p,
      workingDays: p.workingDays.includes(day)
        ? p.workingDays.filter((d) => d !== day)
        : [...p.workingDays, day],
    }));

  const toggleBreakDay = (day) =>
    setNewBreak((p) => ({
      ...p,
      days: p.days.includes(day) ? p.days.filter((d) => d !== day) : [...p.days, day],
    }));

  const addMapping = () =>
    setMappings((p) => [...p, { id: Date.now(), subject: "", teacherId: "" }]);

  const removeMapping = (id) =>
    setMappings((p) => p.filter((m) => m.id !== id));

  const updateMapping = (id, field, val) =>
    setMappings((p) => p.map((m) => (m.id === id ? { ...m, [field]: val } : m)));

  const addBreak = () => {
    if (!newBreak.name || !newBreak.start || !newBreak.end) return;
    setScheduledBreaks((p) => [...p, { ...newBreak, id: Date.now() }]);
    setNewBreak({ name: "", start: "", end: "", days: [] });
  };

  const removeBreak = (id) =>
    setScheduledBreaks((p) => p.filter((b) => b.id !== id));

  const handleGenerate = () => {
    const e = {};
    if (!selectedClass) e.selectedClass = "Please select a class.";
    setErrors(e);
    if (Object.keys(e).length) return;
    console.log("Generate →", { timing, selectedClass, classTeacher, mappings, scheduledBreaks });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cfg-modal" onClick={(e) => e.stopPropagation()}>

        {/* ── Header ── */}
        <div className="cfg-modal-header">
          <div>
            <div className="cfg-modal-title">⚙ Generate Timetable</div>
            <div className="cfg-modal-subtitle">Configure settings before auto-generating the schedule</div>
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>

        {/* ── Body (2 columns) ── */}
        <div className="cfg-modal-body">

          {/* ── LEFT COLUMN ── */}
          <div className="cfg-col">

            {/* School Timing */}
            <Section icon="🕐" title="School Timing">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Start Time</label>
                  <input type="time" className="form-control" value={timing.startTime}
                    onChange={(e) => setTiming({ ...timing, startTime: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">End Time</label>
                  <input type="time" className="form-control" value={timing.endTime}
                    onChange={(e) => setTiming({ ...timing, endTime: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Lunch Break</label>
                <div className="cfg-lunch-row">
                  <input type="time" className="form-control" value={timing.lunchStart}
                    onChange={(e) => setTiming({ ...timing, lunchStart: e.target.value })} />
                  <span className="cfg-lunch-sep">to</span>
                  <input type="time" className="form-control" value={timing.lunchEnd}
                    onChange={(e) => setTiming({ ...timing, lunchEnd: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Working Days</label>
                <DayRow selected={timing.workingDays} onToggle={toggleDay} />
              </div>
            </Section>

            {/* Class Assignment */}
            <Section icon="👥" title="Class Assignment">
              <div className="form-group">
                <label className="form-label">Select Class *</label>
                <select
                  className={`form-control${errors.selectedClass ? " form-control-error" : ""}`}
                  value={selectedClass}
                  onChange={(e) => { setSelectedClass(e.target.value); setErrors({}); }}
                >
                  <option value="">— Choose a class —</option>
                  {classes?.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
                {errors.selectedClass && <div className="form-error">{errors.selectedClass}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Class Teacher</label>
                <select className="form-control" value={classTeacher}
                  onChange={(e) => setClassTeacher(e.target.value)}>
                  <option value="">— Select Class Teacher —</option>
                  {mockTeachers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
            </Section>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="cfg-col">

            {/* Subject–Teacher Mapping */}
            <Section icon="📚" title="Subject–Teacher Mapping"
              action={
                <button className="btn btn-outlined btn-sm" onClick={addMapping} type="button">
                  <PlusIcon /> Add Row
                </button>
              }
            >
              <div className="cfg-mapping-list">
                {mappings.map((m) => {
                  const teacher = mockTeachers.find((t) => t.id === m.teacherId);
                  const qualified = m.subject && teacher && teacher.subjects?.includes(m.subject);
                  const mismatch  = m.subject && teacher && !teacher.subjects?.includes(m.subject);
                  return (
                    <div key={m.id} className="cfg-mapping-row">
                      <select className="form-control" value={m.subject}
                        onChange={(e) => updateMapping(m.id, "subject", e.target.value)}>
                        <option value="">Subject</option>
                        {mockSubjects.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <select className="form-control" value={m.teacherId}
                        onChange={(e) => updateMapping(m.id, "teacherId", e.target.value)}>
                        <option value="">Teacher</option>
                        {mockTeachers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                      </select>
                      {qualified && <span className="cfg-qual-badge match">✓ Match</span>}
                      {mismatch  && <span className="cfg-qual-badge no-match">✗ Mismatch</span>}
                      {mappings.length > 1 && (
                        <button className="cfg-icon-btn" onClick={() => removeMapping(m.id)} type="button">
                          <TrashIcon />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </Section>

            {/* Break Management */}
            <Section icon="☕" title="Break Management">
              {/* Scheduled breaks list */}
              {scheduledBreaks.map((b) => (
                <div key={b.id} className="cfg-break-chip">
                  <span className="cfg-break-chip-name">{b.name}</span>
                  <span className="cfg-break-chip-time">{b.start} – {b.end}</span>
                  <button className="cfg-icon-btn" onClick={() => removeBreak(b.id)} type="button">
                    <TrashIcon />
                  </button>
                </div>
              ))}
              {/* New break form */}
              <div className="form-group">
                <label className="form-label">Break Name</label>
                <input className="form-control" placeholder="e.g. Morning Recess"
                  value={newBreak.name} onChange={(e) => setNewBreak({ ...newBreak, name: e.target.value })} />
              </div>
              <div className="cfg-lunch-row" style={{ marginBottom: 10 }}>
                <input type="time" className="form-control" value={newBreak.start}
                  onChange={(e) => setNewBreak({ ...newBreak, start: e.target.value })} />
                <span className="cfg-lunch-sep">to</span>
                <input type="time" className="form-control" value={newBreak.end}
                  onChange={(e) => setNewBreak({ ...newBreak, end: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Apply to Days</label>
                <DayRow selected={newBreak.days} onToggle={toggleBreakDay} />
              </div>
              <button className="btn btn-outlined btn-sm cfg-add-break-btn" onClick={addBreak} type="button">
                <PlusIcon /> Add Break to Schedule
              </button>
            </Section>
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="cfg-modal-footer">
          <button className="btn btn-outlined" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleGenerate}>
            ⚡ Generate Timetable
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimetableConfigModal;