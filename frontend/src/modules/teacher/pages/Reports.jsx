import { useState } from "react";
import { mockSubjectPerformance, mockMarks, mockAttendanceHistory, mockStudents } from "../../../services/mock/mockData";

const WEEK_DAYS = [
  { key:"2024-03-18", label:"Mon" },
  { key:"2024-03-19", label:"Tue" },
  { key:"2024-03-20", label:"Wed" },
];

const attPct = (dateKey) => {
  const rec = mockAttendanceHistory[dateKey];
  if (!rec) return null;
  const vals = Object.values(rec);
  return Math.round((vals.filter((v) => v === "present").length / vals.length) * 100);
};

/* ── CSV download helper ─────────────────────────────────── */
const downloadCSV = (filename, rows) => {
  const csv  = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
};

/* ── Build CSV rows for each tab ─────────────────────────── */
const buildPerformanceCSV = (subjectPerf, allMarks) => {
  const rows = [["Report: Grade 10-A – Performance Report", "", "", "", ""]];
  rows.push(["Subject", "Average (%)", "Highest", "Passed", "Failed"]);
  subjectPerf.forEach(({ subject, average, highest, passed, failed }) =>
    rows.push([subject, average, highest, passed, failed])
  );
  rows.push([]);
  rows.push(["Top Performers", "", "", "", ""]);
  rows.push(["Student", "Marks", "Grade", "", ""]);
  [...allMarks].sort((a, b) => b.marks - a.marks).slice(0, 10).forEach(({ studentName, marks, grade }) =>
    rows.push([studentName, marks, grade, "", ""])
  );
  return rows;
};

const buildAttendanceCSV = (students, history) => {
  const dateKeys  = Object.keys(history).sort();
  const rows      = [["Report: Grade 10-A – Attendance Report", ...Array(dateKeys.length + 3).fill("")]];
  rows.push(["Student", ...dateKeys, "Present", "Absent", "Late", "%"]);
  students.forEach((st) => {
    const recs = dateKeys.map((dk) => history[dk]?.[st.id] || "—");
    const p = recs.filter((v) => v === "present").length;
    const a = recs.filter((v) => v === "absent").length;
    const l = recs.filter((v) => v === "late").length;
    const pct = recs.filter((v) => v !== "—").length
      ? Math.round(((p + l * 0.5) / recs.filter((v) => v !== "—").length) * 100)
      : 0;
    rows.push([st.name, ...recs, p, a, l, `${pct}%`]);
  });
  return rows;
};

/* ════════════════════════════════════════════════════════
   REPORTS PAGE
   ════════════════════════════════════════════════════════ */
const Reports = () => {
  const [tab,        setTab]        = useState("performance");
  const [exporting,  setExporting]  = useState(null); // null | "pdf" | "excel"

  const sorted      = [...mockSubjectPerformance].sort((a, b) => b.average - a.average);
  const topStudents = [...mockMarks].sort((a, b) => b.marks - a.marks).slice(0, 5);
  const lowStudents = [...mockMarks].sort((a, b) => a.marks - b.marks).slice(0, 5);

  /* ── Export PDF: browser print (print CSS hides nav/buttons) ── */
  const handleExportPDF = () => {
    setExporting("pdf");
    setTimeout(() => {
      window.print();
      setExporting(null);
    }, 300);
  };

  /* ── Export Excel: dynamic CSV built from current tab data ── */
  const handleExportExcel = () => {
    setExporting("excel");
    try {
      if (tab === "performance") {
        downloadCSV(
          "grade10A-performance-report.csv",
          buildPerformanceCSV(mockSubjectPerformance, mockMarks)
        );
      } else {
        downloadCSV(
          "grade10A-attendance-report.csv",
          buildAttendanceCSV(mockStudents, mockAttendanceHistory)
        );
      }
    } finally {
      setExporting(null);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-subtitle">Student performance and attendance analytics for Grade 10-A.</p>
        </div>
        <div className="page-header-actions">
          <button
            className="btn btn-outlined"
            onClick={handleExportPDF}
            disabled={!!exporting}
          >
            {exporting === "pdf" ? <><span className="btn-spinner" /> Preparing…</> : "⬇ Export PDF"}
          </button>
          <button
            className="btn btn-primary"
            onClick={handleExportExcel}
            disabled={!!exporting}
          >
            {exporting === "excel" ? <><span className="btn-spinner" /> Downloading…</> : "⬇ Export Excel"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="report-tabs-bar">
        {[["performance","📊 Performance Report"],["attendance","📅 Attendance Report"]].map(([k, l]) => (
          <button key={k} className={`report-tab ${tab === k ? "active" : ""}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === "performance" && (
        <div className="report-grid">
          {/* Subject Averages */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>Subject-wise Average Marks</div>
            {sorted.map((s) => (
              <div key={s.subject} className="perf-row">
                <span className="perf-subject">{s.subject}</span>
                <div className="perf-bar-wrap">
                  <div className="perf-bar-fill" style={{ width:`${s.average}%`,
                    background: s.average >= 80 ? "var(--success)" : s.average >= 60 ? "var(--primary)" : "var(--danger)" }} />
                </div>
                <span className="perf-value">{s.average}%</span>
              </div>
            ))}
          </div>

          {/* Pass/Fail stats */}
          <div>
            <div className="card" style={{ padding:20, marginBottom:16 }}>
              <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>Pass / Fail Summary</div>
              <table className="data-table">
                <thead><tr><th>Subject</th><th>Passed</th><th>Failed</th><th>Highest</th></tr></thead>
                <tbody>
                  {mockSubjectPerformance.map((s) => (
                    <tr key={s.subject}>
                      <td style={{ fontWeight:600 }}>{s.subject}</td>
                      <td><span className="badge badge-green">{s.passed}</span></td>
                      <td><span className={`badge ${s.failed > 0 ? "badge-red" : "badge-gray"}`}>{s.failed}</span></td>
                      <td style={{ fontWeight:600 }}>{s.highest}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top performers */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>🏆 Top Performers</div>
            {topStudents.map((s, i) => (
              <div key={s.studentId} style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
                <span style={{ fontSize:18 }}>{["🥇","🥈","🥉","4️⃣","5️⃣"][i]}</span>
                <div className="avatar avatar-sm" style={{ background:"var(--primary)" }}>{s.avatar}</div>
                <span style={{ flex:1, fontWeight:600, fontSize:13 }}>{s.studentName}</span>
                <strong style={{ color:"var(--success)" }}>{s.marks}/100</strong>
              </div>
            ))}
          </div>

          {/* Needs improvement */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>⚠ Needs Improvement</div>
            {lowStudents.map((s) => (
              <div key={s.studentId} style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
                <div className="avatar avatar-sm" style={{ background:"var(--danger)" }}>{s.avatar}</div>
                <span style={{ flex:1, fontWeight:600, fontSize:13 }}>{s.studentName}</span>
                <strong style={{ color:"var(--danger)" }}>{s.marks}/100</strong>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "attendance" && (
        <div className="report-grid">
          {/* Weekly attendance */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:16 }}>Weekly Attendance (% Present)</div>
            <div className="att-week-grid" style={{ gridTemplateColumns:`repeat(${WEEK_DAYS.length},1fr)` }}>
              {WEEK_DAYS.map((d) => {
                const pct = attPct(d.key);
                const cls = pct === null ? "" : pct >= 90 ? "good" : pct >= 75 ? "fair" : "poor";
                return (
                  <div key={d.key} className={`att-day-cell ${cls}`}>
                    <div className="day-name">{d.label}</div>
                    <div className="day-pct" style={{ color: pct >= 90 ? "var(--success)" : pct >= 75 ? "var(--warning)" : "var(--danger)" }}>
                      {pct !== null ? `${pct}%` : "N/A"}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize:12, color:"var(--text-muted)", marginTop:8 }}>
              🟢 ≥90% Good &nbsp;🟡 75-89% Fair &nbsp;🔴 &lt;75% Poor
            </div>
          </div>

          {/* Per-student summary */}
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Student Attendance Summary</div>
            <table className="data-table">
              <thead><tr><th>Student</th><th>Present</th><th>Absent</th><th>Late</th><th>%</th></tr></thead>
              <tbody>
                {mockStudents.map((st) => {
                  const recs = Object.values(mockAttendanceHistory).map((day) => day[st.id]).filter(Boolean);
                  const p = recs.filter((v) => v === "present").length;
                  const a = recs.filter((v) => v === "absent").length;
                  const l = recs.filter((v) => v === "late").length;
                  const pct = recs.length ? Math.round(((p + l * 0.5) / recs.length) * 100) : 0;
                  return (
                    <tr key={st.id}>
                      <td style={{ fontWeight:600 }}>{st.name}</td>
                      <td><span className="badge badge-green">{p}</span></td>
                      <td><span className="badge badge-red">{a}</span></td>
                      <td><span className="badge badge-orange">{l}</span></td>
                      <td style={{ fontWeight:700, color: pct >= 90 ? "var(--success)" : pct >= 75 ? "var(--warning)" : "var(--danger)" }}>{pct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
