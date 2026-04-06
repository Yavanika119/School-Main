import { useState } from "react";
import { mockTimetable, mockTimeSlots, SUBJECT_COLORS } from "../../../services/mock/mockData";
import { Fragment } from "react";

const DAYS = [
  { key:"MON", label:"Monday"    },
  { key:"TUE", label:"Tuesday"   },
  { key:"WED", label:"Wednesday" },
  { key:"THU", label:"Thursday"  },
  { key:"FRI", label:"Friday"    },
  { key:"SAT", label:"Saturday"  },
];

/* Derive today's key */
const DAY_MAP = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
const todayKey = DAY_MAP[new Date().getDay()];
const currentHour = new Date().getHours();

const isActiveSlot = (start) => {
  const h = parseInt(start.split(":")[0], 10);
  return h === currentHour;
};

/* ── Daily single-day timeline ── */
const DailyView = ({ entries, slots, dayKey }) => {
  const dayEntries = entries.filter((e) => e.day === dayKey);
  return (
    <div className="card" style={{ overflow:"hidden" }}>
      <div className="daily-timeline">
        {slots.map((slot) => {
          if (slot.type === "break") {
            return (
              <div key={slot.id} className="daily-item is-break">
                <span className="daily-time">{slot.label}</span>
                <div style={{ color:"var(--text-muted)", fontSize:12, fontWeight:600, letterSpacing:"0.6px", textTransform:"uppercase" }}>
                  {slot.breakLabel}
                </div>
              </div>
            );
          }
          const entry  = dayEntries.find((e) => e.start === slot.start);
          const active = isActiveSlot(slot.start);
          const col    = entry ? (SUBJECT_COLORS[entry.subject] || { border:"var(--secondary)", bg:"var(--bg)" }) : null;
          return (
            <div key={slot.id} className={`daily-item${active ? " is-active" : ""}`}>
              <span className="daily-time">{slot.label}</span>
              {entry ? (
                <div className="daily-card" style={{ borderLeftColor:col.border, background:col.bg }}>
                  <div className="daily-subject">{entry.subject}</div>
                  <div className="daily-meta">{entry.teacher} &bull; {entry.room}</div>
                </div>
              ) : (
                <div style={{ color:"var(--text-muted)", fontSize:12, fontStyle:"italic" }}>No class</div>
              )}
              {active && <span className="badge badge-blue" style={{ marginLeft:"auto" }}>Now</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ── Weekly grid ── */
const WeeklyView = ({ entries, slots }) => (
  <div style={{ overflowX:"auto" }}>
    <div style={{
      display:"grid",
      gridTemplateColumns:`90px repeat(6, 1fr)`,
      minWidth:700,
      background:"var(--surface)",
      border:"1px solid var(--border)",
      borderRadius:"var(--radius)",
      overflow:"hidden",
    }}>
      {/* Header */}
      <div style={{ padding:"10px 12px", background:"var(--bg)", borderBottom:"2px solid var(--border)", fontSize:11, fontWeight:700, color:"var(--text-muted)", textTransform:"uppercase" }}>TIME</div>
      {DAYS.map((d) => (
        <div key={d.key} style={{
          padding:"10px 8px", background:"var(--bg)", borderBottom:"2px solid var(--border)",
          fontSize:11, fontWeight:700, color: d.key===todayKey?"var(--primary)":"var(--text-muted)",
          textTransform:"uppercase", textAlign:"center",
          borderLeft:"1px solid var(--border)",
        }}>
          {d.label.slice(0,3)}
          {d.key === todayKey && <div style={{ width:5, height:5, borderRadius:"50%", background:"var(--primary)", margin:"3px auto 0" }} />}
        </div>
      ))}

      {/* Rows */}
      {slots.map((slot) => {
        if (slot.type === "break") {
          return (
            <Fragment key={slot.id}>
              <div style={{ gridColumn:"1/-1", padding:"8px 16px", background:"var(--bg)", borderBottom:"1px solid var(--border)", fontSize:11, fontWeight:700, letterSpacing:"0.8px", color:"var(--text-muted)", textTransform:"uppercase", textAlign:"center" }}>
                {slot.breakLabel}
              </div>
            </Fragment>
          );
        }
        return (
          <Fragment key={slot.id}>
            <div style={{ padding:"10px 12px", borderBottom:"1px solid var(--border)", fontSize:12, fontWeight:600, color:"var(--text-muted)", display:"flex", alignItems:"flex-start" }}>
              {slot.label}
            </div>
            {DAYS.map((d) => {
              const entry = entries.find((e) => e.day === d.key && e.start === slot.start);
              const col   = entry ? (SUBJECT_COLORS[entry.subject] || { border:"var(--secondary)", bg:"var(--bg)" }) : null;
              return (
                <div key={d.key} style={{ padding:6, borderBottom:"1px solid var(--border)", borderLeft:"1px solid var(--border)", minHeight:80 }}>
                  {entry ? (
                    <div style={{ padding:"8px 10px", borderRadius:6, borderLeft:`3px solid ${col.border}`, background:col.bg, height:"100%" }}>
                      <div style={{ fontSize:12, fontWeight:700, color:"var(--text)", marginBottom:2 }}>{entry.subject}</div>
                      <div style={{ fontSize:10, color:"var(--text-muted)" }}>{entry.room}</div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </Fragment>
        );
      })}
    </div>
  </div>
);

/* ── Page ── */
const StudentTimetable = () => {
  const [view,      setView]      = useState("daily");
  const [activeDay, setActiveDay] = useState(todayKey || "MON");

  const entries   = mockTimetable.filter((e) => e.classId === "cls-uuid-10A");
  const timeSlots = mockTimeSlots;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Timetable</h1>
          <p className="page-subtitle">Grade 10 – Section A &bull; Academic Year 2023-24</p>
        </div>
        <div className="page-header-actions">
          <button className={`btn ${view==="daily"  ? "btn-primary":"btn-outlined"}`} onClick={() => setView("daily")}>📅 Daily</button>
          <button className={`btn ${view==="weekly" ? "btn-primary":"btn-outlined"}`} onClick={() => setView("weekly")}>📆 Weekly</button>
        </div>
      </div>

      {/* Daily — day selector */}
      {view === "daily" && (
        <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
          {DAYS.map((d) => (
            <button
              key={d.key}
              className={`btn btn-sm ${activeDay===d.key ? "btn-primary" : "btn-outlined"}`}
              onClick={() => setActiveDay(d.key)}
            >
              {d.label}
              {d.key === todayKey && <span style={{ marginLeft:4, fontSize:10, opacity:.8 }}>●</span>}
            </button>
          ))}
        </div>
      )}

      {view === "daily"
        ? <DailyView entries={entries} slots={timeSlots} dayKey={activeDay} />
        : <WeeklyView entries={entries} slots={timeSlots} />
      }

      {/* Legend */}
      <div style={{ display:"flex", gap:14, marginTop:16, flexWrap:"wrap" }}>
        {Object.entries(SUBJECT_COLORS).map(([sub, col]) => (
          <div key={sub} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"var(--text-muted)" }}>
            <div style={{ width:10, height:10, borderRadius:3, background:col.bg, border:`1.5px solid ${col.border}` }} />
            {sub}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentTimetable;
