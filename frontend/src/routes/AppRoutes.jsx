import { Routes, Route, Navigate } from "react-router-dom";

/* ── Auth ── */
import Login from "../modules/auth/Login";

/* ── Layouts ── */
import Layout from "../shared/Layout";
import StudentLayout from "../shared/StudentLayout";
import ParentLayout from "../shared/ParentLayout";
import CoordinatorLayout from "../shared/CoordinatorLayout";

/* ── Teacher Pages ── */
import Dashboard from "../modules/teacher/pages/Dashboard";
import Timetable from "../modules/teacher/pages/Timetable";
import Attendance from "../modules/teacher/pages/Attendance";
import Homework from "../modules/teacher/pages/Homework";
import Submissions from "../modules/teacher/pages/Submissions";
import Marks from "../modules/teacher/pages/Marks";
import Reports from "../modules/teacher/pages/Reports";
import Communication from "../modules/teacher/pages/Communication";

/* ── Student Pages ── */
import StudentDashboard from "../modules/student/pages/Dashboard";
import StudentTimetable from "../modules/student/pages/Timetable";
import StudentAttendance from "../modules/student/pages/Attendance";
import StudentHomework from "../modules/student/pages/Homework";
import StudentReport from "../modules/student/pages/Report";
import StudentProfile from "../modules/student/pages/Profile";
import StudentNotifications from "../modules/student/pages/Notifications";

/* ── Parent Pages ── */
import ParentDashboard from "../modules/parent/pages/Dashboard";
import ParentAttendance from "../modules/parent/pages/Attendance";
import ParentHomework from "../modules/parent/pages/Homework";
import ParentReports from "../modules/parent/pages/Reports";
import ParentCommunication from "../modules/parent/pages/Communication";
import ParentNotifications from "../modules/parent/pages/Notifications";

/* ── Coordinator Pages ── */
import CoordinatorDashboard from "../modules/coordinator/pages/Dashboard";
import AttendanceMonitoring from "../modules/coordinator/pages/AttendanceMonitoring";
import HomeworkMonitoring from "../modules/coordinator/pages/HomeworkMonitoring";
import TeacherManagement from "../modules/coordinator/pages/TeacherManagement";
import ReportsAnalytics from "../modules/coordinator/pages/ReportsAnalytics";
import Approvals from "../modules/coordinator/pages/Approvals";

/* ─────────────────────────────────────────────
   🔐 INLINE PROTECTED ROUTE
───────────────────────────────────────────── */
const ProtectedRoute = ({ children, role }) => {
  const userRole = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" replace />;

  if (role && userRole !== role) return <Navigate to="/login" replace />;

  return children;
};

const AppRoutes = () => (
  <Routes>

    {/* ───────── LOGIN ───────── */}
    <Route path="/login" element={<Login />} />

    {/* ───────── TEACHER ───────── */}
    <Route
      path="/teacher"
      element={
        <ProtectedRoute role="teacher">
          <Layout />
        </ProtectedRoute>
      }
    >
      <Route index element={<Dashboard />} />
      <Route path="timetable" element={<Timetable />} />
      <Route path="attendance" element={<Attendance />} />
      <Route path="homework" element={<Homework />} />
      <Route path="submissions" element={<Submissions />} />
      <Route path="marks" element={<Marks />} />
      <Route path="reports" element={<Reports />} />
      <Route path="communication" element={<Communication />} />
      <Route path="settings" element={<Navigate to="/teacher" replace />} />
    </Route>

    {/* ───────── STUDENT ───────── */}
    <Route
      path="/student"
      element={
        <ProtectedRoute role="student">
          <StudentLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<StudentDashboard />} />
      <Route path="homework" element={<StudentHomework />} />
      <Route path="attendance" element={<StudentAttendance />} />
      <Route path="reports" element={<StudentReport />} />
      <Route path="timetable" element={<StudentTimetable />} />
      <Route path="profile" element={<StudentProfile />} />
      <Route path="notifications" element={<StudentNotifications />} />
    </Route>

    {/* ───────── PARENT ───────── */}
    <Route
      path="/parent"
      element={
        <ProtectedRoute role="parent">
          <ParentLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<ParentDashboard />} />
      <Route path="attendance" element={<ParentAttendance />} />
      <Route path="homework" element={<ParentHomework />} />
      <Route path="reports" element={<ParentReports />} />
      <Route path="communication" element={<ParentCommunication />} />
      <Route path="notifications" element={<ParentNotifications />} />
    </Route>

    {/* ───────── COORDINATOR ───────── */}
    <Route
      path="/coordinator"
      element={
        <ProtectedRoute role="coordinator">
          <CoordinatorLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<CoordinatorDashboard />} />
      <Route path="attendance" element={<AttendanceMonitoring />} />
      <Route path="homework" element={<HomeworkMonitoring />} />
      <Route path="teachers" element={<TeacherManagement />} />
      <Route path="reports" element={<ReportsAnalytics />} />
      <Route path="approvals" element={<Approvals />} />
    </Route>

    {/* ───────── DEFAULT ───────── */}
    <Route path="*" element={<Navigate to="/login" replace />} />

  </Routes>
);

export default AppRoutes;