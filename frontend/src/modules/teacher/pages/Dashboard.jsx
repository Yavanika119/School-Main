import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  mockTodaySchedule,
  mockPendingTasks,
  mockActivityFeed,
} from "../../../services/mock/mockData";

const STATS = [
  { label:"Classes Today",   kpi:"4",   delta:"2 completed · 2 upcoming", icon:"📅", color:"#EBF5FF", deltaClass:"" },
  { label:"Total Students",  kpi:"36",  delta:"Across 3 classes",         icon:"🎓", color:"#F0FDF4", deltaClass:"up" },
  { label:"Avg Attendance",  kpi:"91%", delta:"↑ 2% vs last week",        icon:"✅", color:"#F0FDF4", deltaClass:"up" },
  { label:"Pending Tasks",   kpi:"4",   delta:"2 due today",              icon:"⏳", color:"#FFFBEB", deltaClass:"down" },
];

const STATUS_BADGE = {
  completed: <span className="badge badge-green">Done</span>,
  upcoming:  <span className="badge badge-blue">Upcoming</span>,
  break:     <span className="badge badge-gray">Break</span>,
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(mockPendingTasks);

  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back, Dr. Smith! Here&rsquo;s your overview for today.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outlined" onClick={() => navigate("/teacher/attendance")}>Mark Attendance</button>
          <button className="btn btn-primary"  onClick={() => navigate("/teacher/homework")}>+ New Homework</button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="dash-stats-grid">
        {STATS.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-left">
              <div className="stat-card-label">{s.label}</div>
              <div className="stat-card-kpi">{s.kpi}</div>
              <div className={`stat-card-delta ${s.deltaClass}`}>{s.delta}</div>
            </div>
            <div className="stat-card-icon" style={{ background: s.color }}>{s.icon}</div>
          </div>
        ))}
      </div>

      {/* Body: Schedule + Side Panel */}
      <div className="dash-body">
        {/* Today's schedule */}
        <div className="schedule-card">
          <div className="schedule-card-header">
            <span className="schedule-card-title">📅 Today&rsquo;s Schedule</span>
            <button className="btn btn-outlined btn-sm" onClick={() => navigate("/teacher/timetable")}>Full Timetable</button>
          </div>
          {mockTodaySchedule.map((s) => (
            <div key={s.id} className={`schedule-item${s.status === "break" ? " break-row" : ""}`}>
              <span className="sched-time">{s.time}</span>
              <span className={`sched-dot ${s.status}`} />
              <div className="sched-info">
                <div className="sched-subject">{s.subject}</div>
                {s.status !== "break" && (
                  <div className="sched-meta">{s.class} &bull; {s.room} &bull; {s.duration}</div>
                )}
              </div>
              <div className="sched-status">{STATUS_BADGE[s.status]}</div>
            </div>
          ))}
        </div>

        {/* Side panel */}
        <div>
          {/* Pending Tasks */}
          <div className="side-card">
            <div className="side-card-header">
              <span className="side-card-title">⏳ Pending Tasks</span>
              <span className="badge badge-orange">{tasks.filter(t => !t.done).length} left</span>
            </div>
            {tasks.map((t) => (
              <div key={t.id} className="task-item" onClick={() => toggleTask(t.id)}>
                <span className={`task-priority ${t.priority}`} />
                <div className={`task-check ${t.done ? "done" : ""}`}>{t.done ? "✓" : ""}</div>
                <div>
                  <div className={`task-text ${t.done ? "done" : ""}`}>{t.text}</div>
                  <div className="task-due">Due: {t.due}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="side-card">
            <div className="side-card-header">
              <span className="side-card-title">🕐 Recent Activity</span>
            </div>
            {mockActivityFeed.map((a) => (
              <div key={a.id} className="activity-item">
                <span className="activity-icon">{a.icon}</span>
                <span className="activity-text">{a.text}</span>
                <span className="activity-time">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;