import { Outlet, useNavigate } from "react-router-dom";
import { useState, useCallback } from "react";
import CoordinatorSidebar from "./CoordinatorSidebar";
import Navbar from "./Navbar";
import { mockApprovalQueue } from "../services/mock/mockData";

const COORDINATOR_USER = { name: "Ms. Patricia Lane", role: "Academic Coordinator", initials: "PL" };

/* Inline coordinator notifications (no dedicated page, so kept local) */
const COORD_NOTIFICATIONS = [
  { id:"cn-001", type:"approval", icon:"⏳", title:"3 Pending Approvals",     text:"Essay and Physics homework assignments are awaiting your review.",       time:"10 min ago",  read:false },
  { id:"cn-002", type:"report",   icon:"📋", title:"Monthly Report Ready",    text:"March 2024 academic performance report is ready for review.",             time:"1 hr ago",    read:false },
  { id:"cn-003", type:"alert",    icon:"⚠️", title:"Attendance Below Threshold",text:"Grade 10-B average attendance dropped to 78% this week.",              time:"2 hrs ago",   read:false },
  { id:"cn-004", type:"teacher",  icon:"👩‍🏫", title:"Teacher Activity Alert", text:"Mr. Wilson hasn't marked attendance for 2 consecutive days.",           time:"Yesterday",   read:true  },
  { id:"cn-005", type:"system",   icon:"🔔", title:"System Maintenance",      text:"Scheduled maintenance on Saturday April 6 from 11 PM – 1 AM.",           time:"2 days ago",  read:true  },
  { id:"cn-006", type:"approval", icon:"✅", title:"Homework Approved",        text:"Grammar Practice — Tenses (Grade 9-A) approved by coordinator.",          time:"3 days ago",  read:true  },
];

const CoordinatorLayout = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(COORD_NOTIFICATIONS);
  const [approvalItems, setApprovalItems] = useState(mockApprovalQueue);

  const handleNotifRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const handleCalendarClick = useCallback(() => {
    navigate("/coordinator/attendance");
  }, [navigate]);

  const unreadCount  = notifications.filter((n) => !n.read).length;
  const pendingCount = approvalItems.filter((i) => i.status === "pending").length;

  return (
    <div className="app-layout">
      <CoordinatorSidebar pendingCount={pendingCount} />
      <div className="main-area">
        <Navbar
          user={COORDINATOR_USER}
          notifCount={unreadCount}
          onCalendarClick={handleCalendarClick}
          notifications={notifications}
          onNotifRead={handleNotifRead}
        />
        <main className="page-content">
          <Outlet context={{ approvalItems, setApprovalItems }} />
        </main>
      </div>
    </div>
  );
};

export default CoordinatorLayout;

