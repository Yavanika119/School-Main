import { useState, useEffect, useCallback } from "react";
import { mockStudents, mockClasses, mockAttendanceHistory } from "../../../services/mock/mockData";
import { saveAttendance } from "../../../services/attendanceService";

const TODAY = new Date().toISOString().split("T")[0];
const AVAIL_DATES = ["2024-03-20", "2024-03-19", "2024-03-18", TODAY];
const COLORS = { present:"#16A34A", absent:"#DC2626", late:"#D97706" };

const initStatus = (date) => {
  const hist = mockAttendanceHistory[date];
  return hist ? { ...hist } : Object.fromEntries(mockStudents.map((s) => [s.id, ""]));
};

/* ── Inline Toast ── */
const Toast = ({ toast }) => {
  if (!toast) return null;
  const styles = {
    success: { bg:"var(--success-light)", color:"var(--success)",  border:"var(--success)"  },
    error:   { bg:"var(--danger-light)",  color:"var(--danger)",   border:"var(--danger)"   },
    info:    { bg:"var(--primary-light)", color:"var(--primary)",  border:"var(--primary)"  },
  }[toast.type] || {};
  return (
    <div className="page-toast" style={{ background:styles.bg, color:styles.color, borderColor:styles.border }}>
      {toast.type === "success" ? "✓" : toast.type === "error" ? "✕" : "ℹ"} {toast.message}
    </div>
  );
};

const Attendance = () => {
  const [classId,  setClassId]  = useState("cls-uuid-10A");
  const [date,     setDate]     = useState(AVAIL_DATES[0]);
  const [status,   setStatus]   = useState(() => initStatus(AVAIL_DATES[0]));
  const [loading,  setLoading]  = useState(false);
  const [toast,    setToast]    = useState(null); // { type: "success"|"error"|"info", message }

  /* Auto-dismiss toast after 4 s */
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(id);
  }, [toast]);

  const showToast = useCallback((type, message) => setToast({ type, message }), []);

  const changeDate = (d) => { setDate(d); setStatus(initStatus(d)); setToast(null); };

  const mark = (sid, val) =>
    setStatus((p) => ({ ...p, [sid]: p[sid] === val ? "" : val }));

  const bulkMark = (val) =>
    setStatus(Object.fromEntries(mockStudents.map((s) => [s.id, val])));

  /* Reset — clears all selections and any toast */
  const handleReset = () => {
    setStatus(Object.fromEntries(mockStudents.map((s) => [s.id, ""])));
    setToast(null);
  };

  /* Save — calls API service */
  const handleSave = async () => {
    const unmarked = mockStudents.filter((s) => !status[s.id]);
    if (unmarked.length > 0) {
      showToast("info", `${unmarked.length} student(s) still unmarked. Please mark everyone before saving.`);
      return;
    }

    setLoading(true);
    setToast(null);
    try {
      await saveAttendance({ classId, date, records: status });
      showToast("success", `Attendance for ${date} saved successfully.`);
    } catch (err) {
      showToast("error", err.message || "Failed to save attendance. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const counts = mockStudents.reduce(
    (a, s) => { const v = status[s.id]; if (v) a[v] = (a[v] || 0) + 1; return a; },
    { present: 0, absent: 0, late: 0 }
  );
  const marked = Object.values(status).filter(Boolean).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance</h1>
          <p className="page-subtitle">Mark daily attendance for your class.</p>
        </div>
        <Toast toast={toast} />
      </div>

      {/* Summary */}
      <div className="att-summary-bar">
        <div className="att-summary-card total">
          <div className="att-summary-num" style={{ color:"var(--primary)" }}>{mockStudents.length}</div>
          <div className="att-summary-label">Total</div>
        </div>
        <div className="att-summary-card present">
          <div className="att-summary-num" style={{ color:COLORS.present }}>{counts.present}</div>
          <div className="att-summary-label">Present</div>
        </div>
        <div className="att-summary-card absent">
          <div className="att-summary-num" style={{ color:COLORS.absent }}>{counts.absent}</div>
          <div className="att-summary-label">Absent</div>
        </div>
        <div className="att-summary-card late">
          <div className="att-summary-num" style={{ color:COLORS.late }}>{counts.late}</div>
          <div className="att-summary-label">Late</div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="att-toolbar">
        <select className="tt-filter-select" value={classId} onChange={(e) => setClassId(e.target.value)}>
          {mockClasses.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <input type="date" className="form-control" style={{ width:160 }} value={date}
          onChange={(e) => changeDate(e.target.value)} />
        <span style={{ fontSize:13, color:"var(--text-muted)" }}>{marked}/{mockStudents.length} marked</span>
        <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
          <button className="btn btn-outlined btn-sm" onClick={() => bulkMark("present")}>✓ All Present</button>
          <button className="btn btn-outlined btn-sm" onClick={() => bulkMark("absent")}>✗ All Absent</button>
          <button className="btn btn-outlined btn-sm" onClick={() => bulkMark("")}>Clear</button>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ overflow:"hidden" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th><th>Student</th><th>Roll No.</th><th>Status</th><th>Mark</th>
            </tr>
          </thead>
          <tbody>
            {mockStudents.map((s) => {
              const st = status[s.id];
              return (
                <tr key={s.id}>
                  <td style={{ color:"var(--text-muted)", width:40 }}>{s.roll}</td>
                  <td>
                    <div className="att-student-name">
                      <div className="avatar avatar-sm" style={{ background:`hsl(${s.id.charCodeAt(2)*30},60%,55%)` }}>{s.avatar}</div>
                      <div>
                        <div style={{ fontWeight:600, fontSize:13 }}>{s.name}</div>
                        <div style={{ fontSize:11, color:"var(--text-muted)" }}>{s.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{s.roll}</td>
                  <td>
                    {st ? (
                      <span className={`badge ${st === "present" ? "badge-green" : st === "absent" ? "badge-red" : "badge-orange"}`}>
                        {st.charAt(0).toUpperCase() + st.slice(1)}
                      </span>
                    ) : <span className="badge badge-gray">Unmarked</span>}
                  </td>
                  <td>
                    <div className="att-status-group">
                      <button className={`att-btn ${st === "present" ? "active-present" : ""}`} onClick={() => mark(s.id, "present")}>P</button>
                      <button className={`att-btn ${st === "absent"  ? "active-absent"  : ""}`} onClick={() => mark(s.id, "absent")}>A</button>
                      <button className={`att-btn ${st === "late"    ? "active-late"    : ""}`} onClick={() => mark(s.id, "late")}>L</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="att-save-bar">
          {/* Reset clears every selection and dismisses any toast */}
          <button
            className="btn btn-outlined"
            onClick={handleReset}
            disabled={loading}
          >
            ↺ Reset
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? (
              <><span className="btn-spinner" /> Saving…</>
            ) : (
              "💾 Save Attendance"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
