import { NavLink, useNavigate } from "react-router-dom";

const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const NAV_ITEMS = [
  { label: "Dashboard",         path: "/coordinator",                    icon: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10" },
  { label: "Attendance",        path: "/coordinator/attendance",         icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { label: "Homework",          path: "/coordinator/homework",           icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" },
  { label: "Teachers",          path: "/coordinator/teachers",           icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 11a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75" },
  { label: "Reports",           path: "/coordinator/reports",            icon: "M18 20V10 M12 20V4 M6 20v-6" },
  { label: "Approvals",         path: "/coordinator/approvals",          icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
];

const CoordinatorSidebar = ({ pendingCount = 0 }) => {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo" style={{ cursor: "pointer" }} onClick={() => navigate("/coordinator")}>
        <div className="sidebar-logo-icon" style={{ background: "#0E9F6E" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="sidebar-logo-text">EduManage</span>
      </div>

      <p className="sidebar-academic-year">Coordinator Portal</p>

      {/* Coordinator info pill */}
      <div style={{
        margin: "0 10px 14px", padding: "10px 12px",
        background: "#ECFDF5", borderRadius: 8,
        display: "flex", alignItems: "center", gap: 10,
        border: "1px solid #A7F3D0",
      }}>
        <div className="avatar avatar-sm" style={{ background: "#0E9F6E", fontSize: 11 }}>PL</div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>Ms. Patricia Lane</div>
          <div style={{ fontSize: 10, color: "var(--text-muted)" }}>Academic Coordinator</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/coordinator"}
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
          >
            <span className="nav-icon"><Icon d={item.icon} /></span>
            <span className="nav-label">{item.label}</span>
            {item.label === "Approvals" && pendingCount > 0 && (
              <span style={{
                background: "var(--danger)", color: "#fff",
                fontSize: 10, fontWeight: 700, borderRadius: 10,
                padding: "1px 6px", marginLeft: "auto",
              }}>
                {pendingCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer — switch views */}
      <div className="sidebar-footer">
        {[
          { label: "Teacher View", path: "/teacher",  icon: "M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" },
          { label: "Parent View",  path: "/parent",  icon: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z" },
        ].map((v) => (
          <div key={v.path} className="nav-item" style={{ cursor: "pointer", color: "var(--text-muted)" }} onClick={() => navigate(v.path)}>
            <span className="nav-icon"><Icon d={v.icon} /></span>
            <span className="nav-label" style={{ fontSize: 12 }}>{v.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default CoordinatorSidebar;

