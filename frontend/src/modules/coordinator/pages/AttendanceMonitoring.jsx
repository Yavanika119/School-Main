import { useState } from "react";
import { mockClassAttendance, mockTeacherCompliance } from "../../../services/mock/mockData";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const dayColor = (v) => v >= 90 ? "good" : v >= 80 ? "fair" : "poor";

/* Low-attendance alerts: classes averaging below 85% */
const LOW_ATT_ALERTS = mockClassAttendance
  .map((c) => ({ ...c, avg: Math.round(Object.values(c.days).reduce((s, v) => s + v, 0) / 5) }))
  .filter((c) => c.avg < 86);

const AttendanceMonitoring = () => {
  const [tab, setTab] = useState("class");
  const [search, setSearch] = useState("");

  const filteredClasses = mockClassAttendance.filter((c) =>
    c.className.toLowerCase().includes(search.toLowerCase()) ||
    c.teacher.toLowerCase().includes(search.toLowerCase())
  );

  const filteredTeachers = mockTeacherCompliance.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance Monitoring</h1>
          <p className="page-subtitle">Class-wise attendance tracking and teacher compliance for this week.</p>
        </div>
      </div>

      {/* Alerts */}
      {LOW_ATT_ALERTS.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          {LOW_ATT_ALERTS.map((c) => (
            <div key={c.classId} style={{ display:"flex", gap:12, alignItems:"center", padding:"12px 16px", marginBottom:8, background:"var(--danger-light)", border:"1px solid #FECACA", borderRadius:"var(--radius)" }}>
              <span style={{ fontSize:18 }}>⚠️</span>
              <div>
                <div style={{ fontWeight:700, fontSize:13, color:"var(--danger)" }}>{c.className} — Low Attendance ({c.avg}%)</div>
                <div style={{ fontSize:12, color:"var(--text-muted)" }}>Class teacher: {c.teacher}. Weekly average is below 86%. Please follow up.</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tabs */}
      <div className="par-comm-tabs" style={{ marginBottom: 20 }}>
        {[{ key:"class", label:"📅 Class-wise Attendance" }, { key:"compliance", label:"✅ Teacher Compliance" }].map((t) => (
          <button key={t.key} className={`par-comm-tab${tab === t.key ? " active" : ""}`} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div style={{ marginBottom: 16 }}>
        <input
          className="form-control" style={{ maxWidth: 320 }}
          placeholder={tab === "class" ? "Search class or teacher…" : "Search teacher or subject…"}
          value={search} onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Class-wise tab */}
      {tab === "class" && (
        <div className="card" style={{ overflow:"hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Teacher</th>
                <th>Students</th>
                {DAYS.map((d) => <th key={d} style={{ textAlign:"center" }}>{d}</th>)}
                <th>Avg</th>
                <th>Marked All</th>
              </tr>
            </thead>
            <tbody>
              {filteredClasses.map((c) => {
                const avg = Math.round(Object.values(c.days).reduce((s, v) => s + v, 0) / 5);
                const avgColor = avg >= 90 ? "var(--success)" : avg >= 80 ? "var(--warning)" : "var(--danger)";
                return (
                  <tr key={c.classId}>
                    <td style={{ fontWeight:700 }}>{c.className}</td>
                    <td style={{ color:"var(--text-muted)" }}>{c.teacher}</td>
                    <td style={{ fontWeight:600 }}>{c.totalStudents}</td>
                    {DAYS.map((d) => {
                      const v = c.days[d];
                      const cls = dayColor(v);
                      return (
                        <td key={d} style={{ textAlign:"center", padding:"8px" }}>
                          <div className={`crd-day-cell ${cls}`} style={{ display:"inline-block", minWidth:46, padding:"6px 8px" }}>
                            <div className="day-val">{v}%</div>
                          </div>
                        </td>
                      );
                    })}
                    <td><span style={{ fontWeight:700, color:avgColor }}>{avg}%</span></td>
                    <td style={{ textAlign:"center" }}>
                      <span style={{ fontSize:18 }}>{c.markedAll ? "✅" : "❌"}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Teacher compliance tab */}
      {tab === "compliance" && (
        <>
          {/* Summary counts */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:20 }}>
            {[
              { label:"Fully Compliant",  val: mockTeacherCompliance.filter((t) => t.status==="compliant").length,     color:"var(--success)", bg:"var(--success-light)" },
              { label:"Warning",          val: mockTeacherCompliance.filter((t) => t.status==="warning").length,        color:"var(--warning)", bg:"var(--warning-light)" },
              { label:"Non-Compliant",    val: mockTeacherCompliance.filter((t) => t.status==="non-compliant").length,  color:"var(--danger)",  bg:"var(--danger-light)"  },
            ].map((s) => (
              <div key={s.label} className="card" style={{ padding:"16px 20px", display:"flex", gap:14, alignItems:"center" }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:26, fontWeight:700, color:s.color }}>{s.val}</div>
                  <div style={{ fontSize:11, color:"var(--text-muted)", fontWeight:600, textTransform:"uppercase" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ overflow:"hidden" }}>
            <table className="data-table">
              <thead>
                <tr><th>Teacher</th><th>Subject</th><th>Days Marked</th><th>Compliance Rate</th><th>Last Marked</th><th>Status</th></tr>
              </thead>
              <tbody>
                {filteredTeachers.map((t) => {
                  const rate = Math.round((t.daysMarked / t.totalDays) * 100);
                  return (
                    <tr key={t.teacherId}>
                      <td style={{ fontWeight:600 }}>{t.name}</td>
                      <td style={{ color:"var(--text-muted)" }}>{t.subject}</td>
                      <td style={{ fontWeight:700 }}>{t.daysMarked}/{t.totalDays}</td>
                      <td>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{ flex:1, height:8, background:"var(--border)", borderRadius:4, overflow:"hidden" }}>
                            <div style={{ width:`${rate}%`, height:"100%", background: rate===100?"var(--success)":rate>=60?"var(--warning)":"var(--danger)", borderRadius:4 }} />
                          </div>
                          <span style={{ fontWeight:700, fontSize:12 }}>{rate}%</span>
                        </div>
                      </td>
                      <td style={{ color:"var(--text-muted)", fontSize:12 }}>{t.lastMarked}</td>
                      <td><span className={`crd-compliance ${t.status}`}>{t.status.replace("-"," ")}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default AttendanceMonitoring;

