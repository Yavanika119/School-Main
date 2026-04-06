import { Outlet, useNavigate } from "react-router-dom";
import { useState, useCallback } from "react";
import ParentSidebar from "./ParentSidebar";
import Navbar from "./Navbar";
import { mockParentNotifications } from "../services/mock/mockData";

const PARENT_USER = { name: "Mr. Robert Johnson", role: "Parent", initials: "RJ" };

const ParentLayout = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(mockParentNotifications);

  const handleNotifRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const handleViewAllNotifs = useCallback(() => {
    navigate("/parent/notifications");
  }, [navigate]);

  const handleCalendarClick = useCallback(() => {
    navigate("/parent/attendance");
  }, [navigate]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="app-layout">
      <ParentSidebar unreadCount={unreadCount} />
      <div className="main-area">
        <Navbar
          user={PARENT_USER}
          notifCount={unreadCount}
          onCalendarClick={handleCalendarClick}
          notifications={notifications}
          onNotifRead={handleNotifRead}
          onViewAllNotifs={handleViewAllNotifs}
        />
        <main className="page-content">
          <Outlet context={{ notifications, setNotifications }} />
        </main>
      </div>
    </div>
  );
};

export default ParentLayout;

