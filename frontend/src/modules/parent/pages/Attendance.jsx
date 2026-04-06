import { useState } from "react";
import { mockStudentMonthlyAttendance, mockParentProfile } from "../../../services/mock/mockData";

const MONTH_NAMES = ["","January","February","March","April","May","June","July","August","September","October","November","December"];
const DAY_LABELS  = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const buildCalendar = (year, month, records) => {
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${year}-${String(month).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    cells.push({ day: d, status: records[key] || null });
  }
  return cells;
};

const ParentAttendance = () => {
  const base = mockStudentMonthlyAttendance;
  const [year,  setYear]  = useState(base.year);
  const [month, setMonth] = useState(base.month);

  /* Only March 2024 has real data; other months show empty */
  const records = (year === base.year && month === base.month) ? base.records : {};
  const cells   = buildCalendar(year, month, records);

  const days    = Object.values(records);
  const present = days.filter((d) => d === "present").length;
  const absent  = days.filter((d) => d === "absent").length;
  const late    = days.filter((d) => d === "late").length;
  const holiday = days.filter((d) => d === "holiday").length;
  const working = days.filter((d) => d !== "holiday").length;
  const pct     = working ? Math.round((present / working) * 100) : 0;

  const prevMonth = () => { if (month === 1) { setYear(y => y - 1); setMonth(12); } else setMonth(m => m - 1); };
  const nextMonth = () => { if (month === 12) { setYear(y => y + 1); setMonth(1);  } else setMonth(m => m + 1); };

  /* Daily log (only for months with data) */
  const logEntries = Object.entries(records)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 10);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance Tracker</h1>
          <p className="page-subtitle">{mockParentProfile.childName}'s monthly attendance record.</p>
        </div>
      </div>

      {/* Summary stats */}
      <div className="cal-summary" style={{ gridTemplateColumns: "repeat(5,1fr)" }}>
        {[
          { cls: "s-total",   val: working,  label: "Working Days" },
          { cls: "s-present", val: present,  label: "Present"      },
          { cls: "s-absent",  val: absent,   label: "Absent"       },
          { cls: "s-late",    val: late,     label: "Late"         },
          { cls: "s-pct",     val: `${pct}%`,label: "Attendance"   },
        ].map((s) => (
          <div key={s.label} className={`cal-stat ${s.cls}`}>
            <div className="cal-stat-num">{s.val}</div>
            <div className="cal-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="par-att-body">
        {/* Calendar */}
        <div className="card" style={{ padding: "20px 24px" }}>
          {/* Month nav */}
          <div className="cal-nav">
            <button className="cal-nav-btn" onClick={prevMonth}>‹ Prev</button>
            <span className="cal-nav-title">{MONTH_NAMES[month]} {year}</span>
            <button className="cal-nav-btn" onClick={nextMonth}>Next ›</button>
          </div>

          <div className="cal-grid">
            {DAY_LABELS.map((d) => <div key={d} className="cal-day-header">{d}</div>)}
            {cells.map((c, i) => {
              if (!c) return <div key={`e-${i}`} className="cal-cell empty" />;
              const today = new Date();
              const isToday = c.day === today.getDate() && month === today.getMonth() + 1 && year === today.getFullYear();
              const dow = new Date(year, month - 1, c.day).getDay();
              const cls = c.status ? c.status : (dow === 0 || dow === 6 ? "weekend" : "");
              return (
                <div key={c.day} className={`cal-cell ${cls}${isToday ? " today" : ""}`}>{c.day}</div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="cal-legend" style={{ marginTop: 16 }}>
            {[
              { cls: "present", color: "#16A34A", label: "Present" },
              { cls: "absent",  color: "#DC2626", label: "Absent"  },
              { cls: "late",    color: "#D97706", label: "Late"    },
              { cls: "holiday", color: "#3B82F6", label: "Holiday" },
              { cls: "weekend", color: "#9CA3AF", label: "Weekend" },
            ].map((l) => (
              <div key={l.label} className="cal-legend-item">
                <div className="cal-legend-dot" style={{ background: l.color }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* Daily log */}
        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", fontWeight: 700, fontSize: 13, color: "var(--text)" }}>
            📋 Recent Daily Log
          </div>
          {logEntries.length === 0 ? (
            <div style={{ padding: 24, textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>No data for this month.</div>
          ) : (
            <div className="par-daily-log">
              {logEntries.map(([date, status]) => {
                const d = new Date(date);
                const label = d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" });
                return (
                  <div key={date} className="par-log-row">
                    <span className="par-log-date">{label}</span>
                    <span className={`par-log-status ${status}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Attendance progress bar */}
      {working > 0 && (
        <div className="card" style={{ padding: "16px 20px", marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13, fontWeight: 600 }}>
            <span>Overall Attendance</span><span style={{ color: pct >= 75 ? "var(--success)" : "var(--danger)" }}>{pct}%</span>
          </div>
          <div style={{ height: 10, background: "var(--border)", borderRadius: 5, overflow: "hidden" }}>
            <div style={{ width: `${pct}%`, height: "100%", background: pct >= 75 ? "var(--success)" : "var(--danger)", borderRadius: 5, transition: "width .5s ease" }} />
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>Minimum required: 75%</div>
        </div>
      )}
    </div>
  );
};

export default ParentAttendance;

