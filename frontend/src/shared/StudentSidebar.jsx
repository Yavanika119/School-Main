import { NavLink, useNavigate } from "react-router-dom";

const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const NAV_ITEMS = [
  { label: "Dashboard",     path: "/student",                icon: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10" },
  { label: "Homework",      path: "/student/homework",       icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" },
  { label: "Attendance",    path: "/student/attendance",     icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { label: "Reports",       path: "/student/reports",        icon: "M18 20V10 M12 20V4 M6 20v-6" },
  { label: "Timetable",     path: "/student/timetable",      icon: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" },
  { label: "Notifications", path: "/student/notifications",  icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" },
  { label: "Profile",       path: "/student/profile",        icon: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z" },
];

const SETTINGS = {
  label: "Settings", path: "/student/settings",
  icon: "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
};

const StudentSidebar = ({ unreadCount = 0 }) => {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo" style={{ cursor: "pointer" }} onClick={() => navigate("/student")}>
        <div className="sidebar-logo-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </div>
        <span className="sidebar-logo-text">EduManage</span>
      </div>

      <p className="sidebar-academic-year">Student Portal</p>

      {/* Student info pill */}
      <div style={{
        margin: "0 10px 14px", padding: "10px 12px",
        background: "var(--primary-light)", borderRadius: 8,
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <div className="avatar avatar-sm" style={{ background: "var(--primary)", fontSize: 11 }}>AJ</div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>Alice Johnson</div>
          <div style={{ fontSize: 10, color: "var(--text-muted)" }}>Grade 10 – Section A</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/student"}
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
          >
            <span className="nav-icon"><Icon d={item.icon} /></span>
            <span className="nav-label">{item.label}</span>
            {item.label === "Notifications" && unreadCount > 0 && (
              <span style={{
                background: "var(--danger)", color: "#fff",
                fontSize: 10, fontWeight: 700, borderRadius: 10,
                padding: "1px 6px", marginLeft: "auto",
              }}>
                {unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <NavLink
          to={SETTINGS.label}
          className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
        >
          <span className="nav-icon"><Icon d={SETTINGS.icon} /></span>
          <span className="nav-label">{SETTINGS.label}</span>
        </NavLink>
        {/* Switch to teacher view */}
        <div
          className="nav-item"
          style={{ marginTop: 4, cursor: "pointer", color: "var(--text-muted)" }}
          onClick={() => navigate("/teacher")}
        >
          <span className="nav-icon">
            <Icon d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" />
          </span>
          <span className="nav-label" style={{ fontSize: 12 }}>Teacher View</span>
        </div>
        <div className="nav-item" style={{ marginTop: 4, cursor: "pointer", color: "var(--text-muted)" }} onClick={() => navigate("/coordinator")}>
          <span className="nav-icon"><Icon d="M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5M2 12l10 5 10-5" /></span>
          <span className="nav-label" style={{ fontSize: 12 }}>Coordinator</span>
        </div>
        <div className="nav-item" style={{ marginTop: 4, cursor: "pointer", color: "var(--text-muted)" }} onClick={() => navigate("/parent")}>
          <span className="nav-icon"><Icon d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z" /></span>
          <span className="nav-label" style={{ fontSize: 12 }}>Parent View</span>
        </div>
      </div>
    </aside>
  );
};

export default StudentSidebar;

