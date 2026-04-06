import { useState } from "react";
import {
  mockClassPerformance,
  mockAttendanceTrend,
  mockStudentMarks,
} from "../../../services/mock/mockData";

const TABS = [
  { key:"overview",    label:"🏫 School Overview" },
  { key:"attendance",  label:"📅 Attendance Trend" },
  { key:"performance", label:"📊 Performance"      },
];

const CLASS_COLORS = ["#0B79E1","#0E9F6E","#8B5CF6","#EF4444"];

/* Grade distribution across all marks */
const gradeDistribution = mockStudentMarks.reduce((acc, m) => {
  acc[m.grade] = (acc[m.grade] || 0) + 1;
  return acc;
}, {});

const GRADE_COLORS = {
  "A+":{ bg:"#D1FAE5", color:"#065F46" }, "A":{ bg:"#D1FAE5", color:"#065F46" },
  "B+":{ bg:"#DBEAFE", color:"#1E40AF" }, "B":{ bg:"#DBEAFE", color:"#1E40AF" },
  "C": { bg:"#FEF3C7", color:"#92400E" }, "F":{ bg:"#FEE2E2", color:"#991B1B" },
};

const maxTrend = Math.max(...mockAttendanceTrend.map((t) => t.pct));

const ReportsAnalytics = () => {
  const [tab, setTab] = useState("overview");

  const exportData = () => {
    const blob = new Blob([JSON.stringify({ classPerformance: mockClassPerformance, attendanceTrend: mockAttendanceTrend }, null, 2)], { type:"application/json" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url; a.download = "school_report.json"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports &amp; Analytics</h1>
          <p className="page-subtitle">School-wide academic performance, attendance trends, and grade distributions.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outlined" onClick={exportData}>⬇ Export JSON</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="crd-report-tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`crd-report-tab${tab===t.key?" active":""}`} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── School Overview ── */}
      {tab === "overview" && (
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
          {/* Class comparison */}
          <div className="card" style={{ overflow:"hidden" }}>
            <div style={{ padding:"14px 20px", borderBottom:"1px solid var(--border)", fontWeight:700, fontSize:14 }}>🏆 Class Comparison</div>
            <table className="data-table">
              <thead>
                <tr><th>Rank</th><th>Class</th><th>Avg Score</th><th>Attendance</th><th>HW Completion</th><th>Top Subject</th></tr>
              </thead>
              <tbody>
                {[...mockClassPerformance].sort((a,b)=>b.avgScore-a.avgScore).map((c, i) => (
                  <tr key={c.className}>
                    <td style={{ fontSize:20 }}>{"🥇🥈🥉🏅"[i]}</td>
                    <td style={{ fontWeight:700 }}>{c.className}</td>
                    <td><span style={{ fontWeight:700, color: c.avgScore>=80?"var(--success)":c.avgScore>=70?"var(--warning)":"var(--danger)" }}>{c.avgScore}%</span></td>
                    <td><span style={{ fontWeight:700, color: c.attendance>=88?"var(--success)":"var(--warning)" }}>{c.attendance}%</span></td>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div style={{ flex:1, height:8, background:"var(--border)", borderRadius:4, overflow:"hidden" }}>
                          <div style={{ width:`${c.hwCompletion}%`, height:"100%", background:CLASS_COLORS[i], borderRadius:4 }} />
                        </div>
                        <span style={{ fontSize:12, fontWeight:600 }}>{c.hwCompletion}%</span>
                      </div>
                    </td>
                    <td style={{ color:"var(--primary)", fontWeight:600 }}>{c.topSubject}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Performance bars per class */}
          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:20 }}>📊 Average Score by Class</div>
            <div className="crd-bar-chart">
              {mockClassPerformance.map((c, i) => (
                <div key={c.className} className="crd-bar-row">
                  <div className="crd-bar-label">{c.className}</div>
                  <div className="crd-bar-track">
                    <div className="crd-bar-fill" style={{ width:`${c.avgScore}%`, background:CLASS_COLORS[i] }} />
                  </div>
                  <div className="crd-bar-val" style={{ color:CLASS_COLORS[i] }}>{c.avgScore}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Attendance Trend ── */}
      {tab === "attendance" && (
        <div className="card" style={{ padding:"20px 24px" }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:24 }}>📅 Monthly Attendance Trend (Oct – Mar)</div>

          {/* Column chart using divs */}
          <div style={{ display:"flex", alignItems:"flex-end", gap:24, height:140, padding:"0 20px", marginBottom:16 }}>
            {mockAttendanceTrend.map((t) => (
              <div key={t.month} className="crd-trend-bar-wrap" style={{ flex:1 }}>
                <div className="crd-trend-bar" style={{ height: `${(t.pct / maxTrend) * 100}px`, background: t.pct >= 90 ? "var(--success)" : t.pct >= 85 ? "var(--primary)" : "var(--warning)" }} />
                <div className="crd-trend-label">{t.month}</div>
                <div style={{ fontSize:11, fontWeight:700, color:"var(--text)" }}>{t.pct}%</div>
              </div>
            ))}
          </div>

          {/* Reference line labels */}
          <div style={{ display:"flex", gap:20, flexWrap:"wrap", marginTop:20 }}>
            {[{ color:"var(--success)", label:"≥ 90% — Excellent" }, { color:"var(--primary)", label:"85–90% — Good" }, { color:"var(--warning)", label:"< 85% — Needs Attention" }].map((l) => (
              <div key={l.label} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12 }}>
                <div style={{ width:12, height:12, borderRadius:3, background:l.color }} />
                {l.label}
              </div>
            ))}
          </div>

          {/* Table */}
          <div style={{ marginTop:24 }}>
            <table className="data-table">
              <thead><tr><th>Month</th><th>School Attendance</th><th>Status</th><th>Change</th></tr></thead>
              <tbody>
                {mockAttendanceTrend.map((t, i) => {
                  const prev = i > 0 ? mockAttendanceTrend[i-1].pct : t.pct;
                  const diff = (t.pct - prev).toFixed(1);
                  const up   = diff >= 0;
                  return (
                    <tr key={t.month}>
                      <td style={{ fontWeight:600 }}>{t.month} 2023</td>
                      <td><span style={{ fontWeight:700, color: t.pct>=90?"var(--success)":t.pct>=85?"var(--primary)":"var(--warning)" }}>{t.pct}%</span></td>
                      <td><span className={`badge ${t.pct>=90?"badge-green":t.pct>=85?"badge-blue":"badge-orange"}`}>{t.pct>=90?"Excellent":t.pct>=85?"Good":"Needs Attention"}</span></td>
                      <td style={{ color: i===0 ? "var(--text-muted)" : up ? "var(--success)" : "var(--danger)", fontWeight:700 }}>
                        {i === 0 ? "—" : `${up?"+":""}${diff}%`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Performance ── */}
      {tab === "performance" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          {/* Subject-wise marks from sample data */}
          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:20 }}>📚 Grade 10-A — Subject Scores</div>
            <div className="crd-bar-chart">
              {mockStudentMarks.map((m) => {
                const pct = Math.round((m.marks / m.maxMarks) * 100);
                const col = pct>=80?"var(--success)":pct>=60?"var(--primary)":"var(--danger)";
                return (
                  <div key={m.subject} className="crd-bar-row">
                    <div className="crd-bar-label">{m.subject}</div>
                    <div className="crd-bar-track">
                      <div className="crd-bar-fill" style={{ width:`${pct}%`, background:col }} />
                    </div>
                    <div className="crd-bar-val" style={{ color:col }}>{pct}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Grade distribution */}
          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:20 }}>🎓 Grade Distribution — Sample</div>
            {Object.entries(gradeDistribution).sort().map(([grade, count]) => {
              const gc = GRADE_COLORS[grade] || { bg:"#F3F4F6", color:"#374151" };
              return (
                <div key={grade} style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
                  <span style={{ padding:"2px 10px", borderRadius:10, fontSize:12, fontWeight:700, background:gc.bg, color:gc.color, minWidth:36, textAlign:"center" }}>{grade}</span>
                  <div style={{ flex:1, height:10, background:"var(--border)", borderRadius:5, overflow:"hidden" }}>
                    <div style={{ width:`${(count/mockStudentMarks.length)*100}%`, height:"100%", background:gc.color, borderRadius:5 }} />
                  </div>
                  <span style={{ fontWeight:700, fontSize:13, color:"var(--text)", minWidth:20 }}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsAnalytics;

