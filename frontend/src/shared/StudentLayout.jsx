import { useState, useMemo, useCallback } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import StudentSidebar from "./StudentSidebar";
import Navbar from "./Navbar";
import {
  mockStudentNotifications,
  mockStudentHomework,
  mockStudentMarks,
  mockTodaySchedule,
} from "../services/mock/mockData";

const STUDENT_USER = {
  name:     "Alice Johnson",
  role:     "Student · Grade 10-A",
  initials: "AJ",
};

const StudentLayout = () => {
  const navigate = useNavigate();

  /* ── Notification state (live, not derived from static import) ── */
  const [notifications, setNotifications] = useState(mockStudentNotifications);

  const handleNotifRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const handleViewAllNotifs = useCallback(() => {
    navigate("/student/notifications");
  }, [navigate]);

  const handleCalendarClick = useCallback(() => {
    navigate("/student/timetable");
  }, [navigate]);

  /* ── Build searchable items from student data ─────────────── */
  const searchItems = useMemo(() => {
    const items = [];

    /* Today's Schedule */
    mockTodaySchedule.forEach((s) => {
      if (s.status === "break") return;
      items.push({
        type:     "schedule",
        icon:     "📅",
        label:    s.subject,
        subtitle: `${s.time} · ${s.class} · ${s.room}`,
        href:     "/student/timetable",
      });
    });

    /* Homework assignments */
    mockStudentHomework.forEach((h) => {
      items.push({
        type:     "homework",
        icon:     "📚",
        label:    h.title,
        subtitle: `${h.subject} · Due ${h.dueDate}`,
        href:     "/student/homework",
      });
    });

    /* Marks / results */
    mockStudentMarks.forEach((m) => {
      items.push({
        type:     "marks",
        icon:     "📊",
        label:    `${m.subject} — ${m.examName}`,
        subtitle: `${m.marks}/${m.maxMarks} · Grade ${m.grade}`,
        href:     "/student/reports",
      });
    });

    /* Quick navigation links */
    [
      { label: "My Attendance",    subtitle: "View attendance records",   href: "/student/attendance",    icon: "✅" },
      { label: "My Timetable",     subtitle: "View weekly schedule",       href: "/student/timetable",     icon: "📅" },
      { label: "My Reports",       subtitle: "View marks and grades",      href: "/student/reports",       icon: "📈" },
      { label: "My Homework",      subtitle: "View homework assignments",  href: "/student/homework",      icon: "📝" },
      { label: "Notifications",    subtitle: "View all notifications",     href: "/student/notifications", icon: "🔔" },
      { label: "My Profile",       subtitle: "View and edit your profile", href: "/student/profile",       icon: "👤" },
    ].forEach((p) => items.push({ ...p, type: "page" }));

    return items;
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="app-layout">
      <StudentSidebar unreadCount={unreadCount} />
      <div className="main-area">
        <Navbar
          user={STUDENT_USER}
          notifCount={unreadCount}
          searchItems={searchItems}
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

export default StudentLayout;

