import { useState } from "react";
import { mockStudentMarks, mockParentProfile, mockStudentMonthlyAttendance } from "../../../services/mock/mockData";

const TABS = [
  { key: "marks",    label: "📋 Marks Table" },
  { key: "progress", label: "📊 Progress" },
  { key: "summary",  label: "🏆 Summary" },
];

const GRADE_COLORS = {
  "A+": { bg: "#D1FAE5", color: "#065F46" },
  "A":  { bg: "#D1FAE5", color: "#065F46" },
  "B+": { bg: "#DBEAFE", color: "#1E40AF" },
  "B":  { bg: "#DBEAFE", color: "#1E40AF" },
  "C":  { bg: "#FEF3C7", color: "#92400E" },
  "F":  { bg: "#FEE2E2", color: "#991B1B" },
};

const SUBJECT_COLORS = {
  Mathematics: "#0B79E1", Physics: "#8B5CF6", English: "#10B981",
  Biology: "#22C55E", Chemistry: "#0EA5E9", History: "#EF4444",
};

const ParentReports = () => {
  const [tab,       setTab]       = useState("marks");
  const [printing,  setPrinting]  = useState(false);
  const child = mockParentProfile.childName;

  const handlePrint = () => {
    setPrinting(true);
    setTimeout(() => { window.print(); setPrinting(false); }, 300);
  };

  const avgScore = Math.round(
    mockStudentMarks.reduce((s, m) => s + Math.round((m.marks / m.maxMarks) * 100), 0) / mockStudentMarks.length
  );
  const avgClassScore = Math.round(
    mockStudentMarks.reduce((s, m) => s + Math.round((m.classAvg / m.maxMarks) * 100), 0) / mockStudentMarks.length
  );
  const bestSubject  = [...mockStudentMarks].sort((a, b) => (b.marks/b.maxMarks) - (a.marks/a.maxMarks))[0];
  const lowestSubject = [...mockStudentMarks].sort((a, b) => (a.marks/a.maxMarks) - (b.marks/b.maxMarks))[0];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Academic Reports</h1>
          <p className="page-subtitle">{child}'s marks, grades and performance against class average.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={handlePrint} disabled={printing}>
            {printing ? "⏳ Preparing…" : "📄 Download Report Card"}
          </button>
        </div>
      </div>

      {/* Top summary row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        {[
          { label: "Your Avg",    val: `${avgScore}%`,       icon: "📊", color: "#0B79E1", bg: "#EBF4FD" },
          { label: "Class Avg",   val: `${avgClassScore}%`,  icon: "👥", color: "#5E78A2", bg: "#EEF2F8" },
          { label: "Best Subject", val: bestSubject.subject, icon: "🏆", color: "#16A34A", bg: "#F0FDF4" },
          { label: "Needs Focus", val: lowestSubject.subject,icon: "📌", color: "#D97706", bg: "#FFFBEB" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ padding: "16px 20px", display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: s.color, lineHeight: 1.2 }}>{s.val}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, marginTop: 3 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="par-comm-tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`par-comm-tab${tab === t.key ? " active" : ""}`} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Marks table */}
      {tab === "marks" && (
        <div className="card" style={{ overflow: "hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Exam</th>
                <th>Score</th>
                <th>Max</th>
                <th>%</th>
                <th>Grade</th>
                <th>Class Avg</th>
                <th>Rank</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {mockStudentMarks.map((m) => {
                const pct = Math.round((m.marks / m.maxMarks) * 100);
                const gc  = GRADE_COLORS[m.grade] || { bg: "#F3F4F6", color: "#374151" };
                return (
                  <tr key={m.subject}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 10, height: 10, borderRadius: 2, background: SUBJECT_COLORS[m.subject] || "#9CA3AF", flexShrink: 0 }} />
                        <span style={{ fontWeight: 600 }}>{m.subject}</span>
                      </div>
                    </td>
                    <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{m.examName}</td>
                    <td style={{ fontWeight: 700 }}>{m.marks}</td>
                    <td style={{ color: "var(--text-muted)" }}>{m.maxMarks}</td>
                    <td>
                      <span style={{ fontWeight: 700, color: pct >= 80 ? "var(--success)" : pct >= 60 ? "var(--warning)" : "var(--danger)" }}>{pct}%</span>
                    </td>
                    <td><span style={{ padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 700, background: gc.bg, color: gc.color }}>{m.grade}</span></td>
                    <td style={{ color: "var(--text-muted)" }}>{Math.round((m.classAvg / m.maxMarks) * 100)}%</td>
                    <td style={{ fontWeight: 700 }}>#{m.rank}</td>
                    <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{m.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Progress bars */}
      {tab === "progress" && (
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", marginBottom: 20 }}>Performance vs Class Average</div>
          {mockStudentMarks.map((m) => {
            const myPct  = Math.round((m.marks / m.maxMarks) * 100);
            const clsPct = Math.round((m.classAvg / m.maxMarks) * 100);
            const col = SUBJECT_COLORS[m.subject] || "var(--primary)";
            return (
              <div key={m.subject} style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13 }}>
                  <span style={{ fontWeight: 700, color: "var(--text)" }}>{m.subject}</span>
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>You: <strong style={{ color: col }}>{myPct}%</strong> · Class: {clsPct}%</span>
                </div>
                {/* Your score */}
                <div style={{ marginBottom: 5 }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3 }}>Your Score</div>
                  <div style={{ height: 10, background: "var(--border)", borderRadius: 5, overflow: "hidden" }}>
                    <div style={{ width: `${myPct}%`, height: "100%", background: col, borderRadius: 5, transition: "width .5s" }} />
                  </div>
                </div>
                {/* Class avg */}
                <div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3 }}>Class Average</div>
                  <div style={{ height: 6, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ width: `${clsPct}%`, height: "100%", background: "var(--secondary)", borderRadius: 3, transition: "width .5s" }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Summary */}
      {tab === "summary" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div className="card" style={{ padding: "20px 24px" }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 16, color: "var(--text)" }}>🏆 Subject Rankings</div>
            {[...mockStudentMarks].sort((a, b) => a.rank - b.rank).map((m, i) => (
              <div key={m.subject} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: i < 3 ? ["#FFD700","#C0C0C0","#CD7F32"][i] : "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: i < 3 ? "#fff" : "var(--text-muted)", flexShrink: 0 }}>
                  {i < 3 ? ["🥇","🥈","🥉"][i] : `#${m.rank}`}
                </div>
                <span style={{ fontWeight: 600, flex: 1 }}>{m.subject}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: SUBJECT_COLORS[m.subject] || "var(--primary)" }}>
                  {Math.round((m.marks / m.maxMarks) * 100)}%
                </span>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: "20px 24px" }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 16, color: "var(--text)" }}>📊 Grade Distribution</div>
            {Object.entries(
              mockStudentMarks.reduce((acc, m) => { acc[m.grade] = (acc[m.grade] || 0) + 1; return acc; }, {})
            ).sort().map(([grade, count]) => {
              const gc = GRADE_COLORS[grade] || { bg: "#F3F4F6", color: "#374151" };
              return (
                <div key={grade} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ padding: "2px 10px", borderRadius: 10, fontSize: 12, fontWeight: 700, background: gc.bg, color: gc.color }}>{grade}</span>
                  <div style={{ flex: 1, height: 8, background: "var(--border)", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: `${(count / mockStudentMarks.length) * 100}%`, height: "100%", background: gc.color, borderRadius: 4 }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", minWidth: 20 }}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ══ Print-only Report Card ══ */}
      <div className="par-report-print">
        <div className="par-rp-header">
          <div className="par-rp-school">🏫 EduManage Academy</div>
          <div className="par-rp-title">Student Report Card — Academic Year 2023-24</div>
          <div className="par-rp-subtitle">Term 2 Examination Results</div>
        </div>

        {/* Student info */}
        <div className="par-rp-info-grid">
          <div><span className="par-rp-lbl">Student Name</span><span className="par-rp-val">{child}</span></div>
          <div><span className="par-rp-lbl">Class</span><span className="par-rp-val">{mockParentProfile.childClass}</span></div>
          <div><span className="par-rp-lbl">Roll No.</span><span className="par-rp-val">{mockParentProfile.childRoll}</span></div>
          <div><span className="par-rp-lbl">Class Teacher</span><span className="par-rp-val">Dr. Smith</span></div>
          <div><span className="par-rp-lbl">Avg Score</span><span className="par-rp-val">{avgScore}%</span></div>
          <div>
            <span className="par-rp-lbl">Attendance</span>
            <span className="par-rp-val">
              {(() => {
                const rec = Object.values(mockStudentMonthlyAttendance.records);
                const p   = rec.filter((d) => d === "present").length;
                const w   = rec.filter((d) => d !== "holiday").length;
                return `${Math.round((p / w) * 100)}%`;
              })()}
            </span>
          </div>
        </div>

        {/* Marks table */}
        <table className="par-rp-table">
          <thead>
            <tr>
              <th>Subject</th><th>Exam</th><th>Score</th><th>Max</th><th>%</th><th>Grade</th><th>Class Avg</th><th>Rank</th>
            </tr>
          </thead>
          <tbody>
            {mockStudentMarks.map((m) => {
              const pct = Math.round((m.marks / m.maxMarks) * 100);
              return (
                <tr key={m.subject}>
                  <td style={{ fontWeight:600 }}>{m.subject}</td>
                  <td>{m.examName}</td>
                  <td style={{ fontWeight:700 }}>{m.marks}</td>
                  <td>{m.maxMarks}</td>
                  <td style={{ fontWeight:700, color: pct>=80?"#16A34A":pct>=60?"#D97706":"#DC2626" }}>{pct}%</td>
                  <td style={{ fontWeight:700 }}>{m.grade}</td>
                  <td>{Math.round((m.classAvg / m.maxMarks) * 100)}%</td>
                  <td>#{m.rank}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Summary row */}
        <div className="par-rp-summary">
          <div><strong>Overall Average:</strong> {avgScore}%</div>
          <div><strong>Best Subject:</strong> {bestSubject.subject} ({Math.round((bestSubject.marks/bestSubject.maxMarks)*100)}%)</div>
          <div><strong>Needs Improvement:</strong> {lowestSubject.subject}</div>
          <div><strong>Class Average:</strong> {avgClassScore}%</div>
        </div>

        {/* Signatures */}
        <div className="par-rp-signatures">
          <div className="par-rp-sig"><div className="par-rp-sig-line" /><div>Class Teacher</div></div>
          <div className="par-rp-sig"><div className="par-rp-sig-line" /><div>Principal</div></div>
          <div className="par-rp-sig"><div className="par-rp-sig-line" /><div>Parent / Guardian</div></div>
        </div>
        <div className="par-rp-footer">Generated by EduManage · {new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})}</div>
      </div>
    </div>
  );
};

export default ParentReports;

