import { useNavigate } from "react-router-dom";
import {
  mockCurrentStudent,
  mockStudentHomework,
  mockStudentNotifications,
  mockStudentMarks,
  mockTodaySchedule,
} from "../../../services/mock/mockData";

const TODAY = new Date().toISOString().split("T")[0];

const duePriority = (dueDate) => {
  if (!dueDate) return "upcoming";
  if (dueDate < TODAY) return "overdue";
  if (dueDate === TODAY) return "today";
  return "upcoming";
};

const STATUS_BADGE = {
  completed: <span className="badge badge-green">Done</span>,
  upcoming:  <span className="badge badge-blue">Upcoming</span>,
  break:     <span className="badge badge-gray">Break</span>,
};

const StudentDashboard = () => {
  const navigate = useNavigate();
  const pending  = mockStudentHomework.filter((h) => h.status === "pending");
  const attPct   = 91; // from attendance data
  const topMark  = mockStudentMarks.reduce((b, m) => Math.round((m.marks / m.maxMarks) * 100) > b ? Math.round((m.marks / m.maxMarks) * 100) : b, 0);
  const unread   = mockStudentNotifications.filter((n) => !n.read).length;

  const STATS = [
    { label:"Classes Today",    kpi:"4",        icon:"📅", color:"#EBF5FF", delta:"2 completed · 2 upcoming" },
    { label:"Pending Homework", kpi:String(pending.length), icon:"📚", color:"#FFFBEB", delta:`${pending.length} due soon` },
    { label:"Attendance",       kpi:`${attPct}%`,icon:"✅", color:"#F0FDF4", delta:"March 2024" },
    { label:"Best Score",       kpi:`${topMark}%`,icon:"🏆",color:"#F5F3FF", delta:"English Mid-Term" },
  ];

  return (
    <div>
      {/* Greeting */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {mockCurrentStudent.name.split(" ")[0]}! 👋</h1>
          <p className="page-subtitle">{mockCurrentStudent.className} &bull; Roll No. {mockCurrentStudent.rollNumber}</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outlined" onClick={() => navigate("/student/timetable")}>📅 Timetable</button>
          <button className="btn btn-primary"  onClick={() => navigate("/student/homework")}>📚 My Homework</button>
        </div>
      </div>

      {/* Stats */}
      <div className="std-stats-grid">
        {STATS.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-left">
              <div className="stat-card-label">{s.label}</div>
              <div className="stat-card-kpi">{s.kpi}</div>
              <div className="stat-card-delta">{s.delta}</div>
            </div>
            <div className="stat-card-icon" style={{ background: s.color }}>{s.icon}</div>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="std-dash-body">
        {/* Today's Schedule */}
        <div className="schedule-card">
          <div className="schedule-card-header">
            <span className="schedule-card-title">📅 Today&rsquo;s Classes</span>
            <button className="btn btn-outlined btn-sm" onClick={() => navigate("/student/timetable")}>Full Timetable</button>
          </div>
          {mockTodaySchedule.map((s) => (
            <div key={s.id} className={`schedule-item${s.status === "break" ? " break-row" : ""}`}>
              <span className="sched-time">{s.time}</span>
              <span className={`sched-dot ${s.status}`} />
              <div className="sched-info">
                <div className="sched-subject">{s.subject}</div>
                {s.status !== "break" && (
                  <div className="sched-meta">{s.class} &bull; {s.room}</div>
                )}
              </div>
              <div className="sched-status">{STATUS_BADGE[s.status]}</div>
            </div>
          ))}
        </div>

        {/* Side panel */}
        <div>
          {/* Homework reminders */}
          <div className="side-card" style={{ marginBottom: 16 }}>
            <div className="side-card-header">
              <span className="side-card-title">📚 Homework Reminders</span>
              <button className="btn btn-outlined btn-sm" onClick={() => navigate("/student/homework")}>View All</button>
            </div>
            {mockStudentHomework.filter((h) => h.status === "pending").map((h) => {
              const prio = duePriority(h.dueDate);
              return (
                <div key={h.id} className="std-hw-reminder">
                  <span className="std-hw-dot" style={{ background: prio === "overdue" ? "var(--danger)" : prio === "today" ? "var(--warning)" : "var(--primary)" }} />
                  <div className="std-hw-info">
                    <div className="std-hw-title">{h.title}</div>
                    <div className="std-hw-sub">{h.subject} &bull; Due {h.dueDate}</div>
                  </div>
                  <span className={`std-hw-due-tag ${prio}`}>{prio === "overdue" ? "Overdue" : prio === "today" ? "Due Today" : "Upcoming"}</span>
                </div>
              );
            })}
            {pending.length === 0 && (
              <div style={{ padding: "20px 16px", textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>🎉 All homework done!</div>
            )}
          </div>

          {/* Notifications */}
          <div className="side-card">
            <div className="side-card-header">
              <span className="side-card-title">🔔 Notifications</span>
              {unread > 0 && <span className="badge badge-blue">{unread} new</span>}
            </div>
            {mockStudentNotifications.slice(0, 4).map((n) => (
              <div key={n.id} className="activity-item" style={{ background: n.read ? "" : "var(--primary-light)" }}>
                <span className="activity-icon">{n.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: n.read ? 400 : 700, color: "var(--text)" }}>{n.title}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{n.text.slice(0, 55)}…</div>
                </div>
                <span className="activity-time">{n.time}</span>
              </div>
            ))}
            <div style={{ padding: "10px 16px", textAlign: "center" }}>
              <button className="btn btn-outlined btn-sm" onClick={() => navigate("/student/notifications")}>View All</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
