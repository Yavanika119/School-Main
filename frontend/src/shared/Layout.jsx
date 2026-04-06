import { Outlet, useNavigate } from "react-router-dom";
import { useState, useCallback } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { mockNotifications } from "../services/mock/mockData";

const TEACHER_USER = { name: "Dr. Smith", role: "Teacher", initials: "DS" };

const Layout = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(mockNotifications);

  const handleNotifRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const handleViewAllNotifs = useCallback(() => {
    navigate("/teacher/communication");
  }, [navigate]);

  const handleCalendarClick = useCallback(() => {
    navigate("/teacher/timetable");
  }, [navigate]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <Navbar
          user={TEACHER_USER}
          notifCount={unreadCount}
          onCalendarClick={handleCalendarClick}
          notifications={notifications}
          onNotifRead={handleNotifRead}
          onViewAllNotifs={handleViewAllNotifs}
        />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;