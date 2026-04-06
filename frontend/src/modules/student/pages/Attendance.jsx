import { useState } from "react";
import { mockStudentMonthlyAttendance } from "../../../services/mock/mockData";

const MONTH_NAMES = ["","January","February","March","April","May","June","July","August","September","October","November","December"];
const DAY_LABELS  = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];


const getDays = (year, month) => {
  const firstDay    = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  return [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
};

const pad = (n) => String(n).padStart(2, "0");
const todayStr = new Date().toISOString().split("T")[0];

const StudentAttendance = () => {
  const [year,  setYear]  = useState(mockStudentMonthlyAttendance.year);
  const [month, setMonth] = useState(mockStudentMonthlyAttendance.month);

  const records = mockStudentMonthlyAttendance.records;
  const days    = getDays(year, month);

  const getStatus = (day) => {
    if (!day) return "empty";
    const date = new Date(year, month - 1, day);
    if (date.getDay() === 0) return "weekend";           // Sunday
    const key = `${year}-${pad(month)}-${pad(day)}`;
    return records[key] || "no-data";
  };

  /* Stats */
  const allKeys = Object.keys(records).filter((k) => k.startsWith(`${year}-${pad(month)}`));
  const counts  = allKeys.reduce((a, k) => { a[records[k]] = (a[records[k]] || 0) + 1; return a; }, {});
  const workingDays = allKeys.length;
  const present     = counts.present  || 0;
  const absent      = counts.absent   || 0;
  const late        = counts.late     || 0;
  const pct = workingDays > 0 ? Math.round(((present + late * 0.5) / workingDays) * 100) : 0;

  const prevMonth = () => { if (month === 1) { setMonth(12); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const nextMonth = () => { if (month === 12) { setMonth(1);  setYear(y => y + 1); } else setMonth(m => m + 1); };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Attendance</h1>
          <p className="page-subtitle">Monthly attendance record and statistics.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="cal-summary">
        {[
          { label:"Working Days", num: workingDays, cls:"s-total",   color:"var(--primary)" },
          { label:"Present",      num: present,     cls:"s-present", color:"var(--success)" },
          { label:"Absent",       num: absent,      cls:"s-absent",  color:"var(--danger)"  },
          { label:"Late",         num: late,        cls:"s-late",    color:"var(--warning)" },
          { label:"Attendance %", num: `${pct}%`,  cls:"s-pct",    color:"#7C3AED"        },
        ].map((s) => (
          <div key={s.label} className={`cal-stat ${s.cls}`}>
            <div className="cal-stat-num" style={{ color: s.color }}>{s.num}</div>
            <div className="cal-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Calendar card */}
      <div className="card" style={{ padding: 24 }}>
        {/* Navigation */}
        <div className="cal-nav">
          <button className="cal-nav-btn" onClick={prevMonth}>← Prev</button>
          <span className="cal-nav-title">{MONTH_NAMES[month]} {year}</span>
          <button className="cal-nav-btn" onClick={nextMonth}>Next →</button>
        </div>

        {/* Day headers */}
        <div className="cal-grid" style={{ marginBottom: 6 }}>
          {DAY_LABELS.map((d) => (
            <div key={d} className="cal-day-header">{d}</div>
          ))}
        </div>

        {/* Day cells */}
        <div className="cal-grid">
          {days.map((day, idx) => {
            const status  = getStatus(day);
            const dateStr = day ? `${year}-${pad(month)}-${pad(day)}` : "";
            const isToday = dateStr === todayStr;
            return (
              <div
                key={idx}
                className={`cal-cell ${status} ${isToday ? "today" : ""}`}
                title={status !== "empty" ? status.charAt(0).toUpperCase() + status.slice(1) : ""}
              >
                {day || ""}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="cal-legend">
          {[
            { label:"Present", color:"#BBF7D0",  bg:"var(--success-light)" },
            { label:"Absent",  color:"#FECACA",  bg:"var(--danger-light)"  },
            { label:"Late",    color:"#FDE68A",  bg:"var(--warning-light)" },
            { label:"Holiday", color:"#BFDBFE",  bg:"#EFF6FF" },
            { label:"Weekend", color:"var(--border)", bg:"var(--bg)" },
          ].map((l) => (
            <div key={l.label} className="cal-legend-item">
              <div className="cal-legend-dot" style={{ background: l.bg, border: `1.5px solid ${l.color}` }} />
              {l.label}
            </div>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="card" style={{ padding: "16px 20px", marginTop: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
          <span style={{ fontWeight: 700 }}>Overall Attendance</span>
          <span style={{ fontWeight: 700, color: pct >= 75 ? "var(--success)" : "var(--danger)" }}>{pct}%</span>
        </div>
        <div className="tt-stats-bar-bg" style={{ height: 10 }}>
          <div className="tt-stats-bar-fill"
            style={{ width: `${pct}%`, background: pct >= 90 ? "var(--success)" : pct >= 75 ? "var(--warning)" : "var(--danger)" }} />
        </div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>
          {pct >= 90 ? "🟢 Excellent attendance!" : pct >= 75 ? "🟡 Attendance is acceptable. Aim for 90%+" : "🔴 Attendance below 75%. Please improve."}
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;
