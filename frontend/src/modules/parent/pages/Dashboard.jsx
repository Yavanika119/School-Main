import { useNavigate } from "react-router-dom";
import {
  mockParentProfile,
  mockChildAlerts,
  mockStudentMonthlyAttendance,
  mockStudentHomework,
  mockStudentMarks,
  mockParentNotifications,
} from "../../../services/mock/mockData";

/* Derive quick stats */
const records = mockStudentMonthlyAttendance.records;
const days    = Object.values(records);
const present = days.filter((d) => d === "present").length;
const attPct  = Math.round((present / days.filter((d) => d !== "holiday").length) * 100);
const pending  = mockStudentHomework.filter((h) => h.status === "pending").length;
const avgMark  = Math.round(
  mockStudentMarks.reduce((s, m) => s + Math.round((m.marks / m.maxMarks) * 100), 0) /
    mockStudentMarks.length
);
const unread = mockParentNotifications.filter((n) => !n.read).length;

const QUICK_STATS = [
  { label: "Attendance",     value: `${attPct}%`,  icon: "📅", color: "#16A34A", bg: "#F0FDF4" },
  { label: "Average Score",  value: `${avgMark}%`, icon: "📊", color: "#0B79E1", bg: "#EBF4FD" },
  { label: "Pending HW",     value: pending,        icon: "📚", color: "#D97706", bg: "#FFFBEB" },
];

/* Today's schedule (static sample for Alice) */
const TODAY_SCHEDULE = [
  { time: "08:00", subject: "Mathematics",  teacher: "Dr. Smith",   room: "Room 12", status: "done"   },
  { time: "09:00", subject: "Biology",      teacher: "Ms. Green",   room: "Lab 2",   status: "done"   },
  { time: "10:00", subject: "RECESS BREAK", teacher: "",            room: "",         status: "break"  },
  { time: "11:00", subject: "Physics",      teacher: "Prof. Jones", room: "Room 8",  status: "active" },
  { time: "12:00", subject: "English",      teacher: "Ms. Davis",   room: "Room 5",  status: "upcoming"},
  { time: "13:00", subject: "LUNCH BREAK",  teacher: "",            room: "",         status: "break"  },
  { time: "14:00", subject: "History",      teacher: "Mr. Wilson",  room: "Room 3",  status: "upcoming"},
];

const DOT_COLOR = { done: "var(--success)", active: "var(--primary)", upcoming: "var(--text-muted)", break: "var(--border)" };

const ParentDashboard = () => {
  const navigate = useNavigate();
  const p = mockParentProfile;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Parent Dashboard</h1>
          <p className="page-subtitle">Overview of {p.childName}'s academic progress and activity.</p>
        </div>
        <div className="page-header-actions">
          {unread > 0 && (
            <button className="btn btn-primary" onClick={() => navigate("/parent/notifications")}>
              🔔 {unread} New Alerts
            </button>
          )}
        </div>
      </div>

      {/* Child info card */}
      <div className="par-child-card">
        <div className="par-child-av">{p.childAvatar}</div>
        <div style={{ flex: 1 }}>
          <div className="par-child-name">{p.childName}</div>
          <div className="par-child-class">{p.childClass}</div>
          <div className="par-child-roll">Roll No: {p.childRoll}</div>
          <div className="par-child-stats">
            {QUICK_STATS.map((s) => (
              <div key={s.label}>
                <div className="par-child-stat-val">{s.value}</div>
                <div className="par-child-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, opacity: .8, marginBottom: 4 }}>Class Teacher</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Dr. Smith</div>
          <div style={{ fontSize: 11, opacity: .7, marginTop: 2 }}>Grade 10 – Section A</div>
        </div>
      </div>

      {/* Alert banners */}
      {mockChildAlerts.map((a) => (
        <div key={a.id} className={`par-alert-banner ${a.severity}`}>
          <span className="par-alert-icon">{a.icon}</span>
          <div>
            <div className="par-alert-title">{a.title}</div>
            <div className="par-alert-text">{a.text}</div>
          </div>
        </div>
      ))}

      {/* Quick stats row */}
      <div className="par-stats-row" style={{ marginTop: 20 }}>
        {QUICK_STATS.map((s) => (
          <div key={s.label} className="card" style={{ padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4, fontWeight: 600 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Body: schedule + quick links */}
      <div className="par-dash-grid" style={{ marginTop: 20 }}>
        {/* Today's schedule */}
        <div className="schedule-card">
          <div className="schedule-card-header">
            <span className="schedule-card-title">📅 Today's Schedule — {p.childName}</span>
            <button className="btn btn-outlined btn-sm" onClick={() => navigate("/parent/attendance")}>View Attendance</button>
          </div>
          {TODAY_SCHEDULE.map((s, i) => (
            <div key={i} className={`schedule-item${s.status === "break" ? " break-row" : ""}${s.status === "active" ? " is-active" : ""}`}>
              <span className="sched-time">{s.time}</span>
              <span className="sched-dot" style={{ background: DOT_COLOR[s.status] }} />
              <div className="sched-info">
                <div className="sched-subject">{s.subject}</div>
                {s.teacher && <div className="sched-meta">{s.teacher} · {s.room}</div>}
              </div>
              {s.status === "active" && <span className="badge badge-blue" style={{ marginLeft: "auto" }}>Now</span>}
            </div>
          ))}
        </div>

        {/* Right: Quick actions + recent notifications */}
        <div>
          <div className="side-card" style={{ marginBottom: 16 }}>
            <div className="side-card-header">
              <span className="side-card-title">⚡ Quick Actions</span>
            </div>
            {[
              { label: "📚 View Homework",      path: "/parent/homework"       },
              { label: "📊 Check Reports",      path: "/parent/reports"        },
              { label: "💬 Message Teacher",    path: "/parent/communication"  },
              { label: "🔔 All Notifications",  path: "/parent/notifications"  },
            ].map((q) => (
              <div key={q.path} className="task-item" onClick={() => navigate(q.path)}>
                <span className="task-text">{q.label}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
              </div>
            ))}
          </div>

          <div className="side-card">
            <div className="side-card-header">
              <span className="side-card-title">🔔 Recent Notifications</span>
              <button className="btn btn-outlined btn-sm" onClick={() => navigate("/parent/notifications")}>See all</button>
            </div>
            {mockParentNotifications.slice(0, 4).map((n) => (
              <div key={n.id} className="activity-item" style={{ background: !n.read ? "var(--primary-light)" : undefined }}>
                <span className="activity-icon">{n.icon}</span>
                <div style={{ flex: 1 }}>
                  <div className="activity-text" style={{ fontWeight: !n.read ? 600 : 400 }}>{n.title}</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;

