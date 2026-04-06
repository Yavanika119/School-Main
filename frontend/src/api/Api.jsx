import axios from "axios";

/* ══════════════════════════════════════════════════════════════════
   CONFIGURATION
   ▸ Change ONLY BASE_URL to point to your live backend.
   ▸ Toggle USE_MOCK: true = mock data  |  false = live API calls.
══════════════════════════════════════════════════════════════════ */
const BASE_URL = "https://api.yourdomain.com/api/v1";
export const USE_MOCK = true; // 🔥 Change ONLY this line to switch to live

/* ══════════════════════════════════════════════════════════════════
   AXIOS INSTANCE
══════════════════════════════════════════════════════════════════ */
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

/* ── Request interceptor: attach JWT token ── */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* ── Response interceptor: unwrap data / handle 401 ── */
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    console.error("API ERROR:", err?.response?.data || err.message);
    if (err?.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

/* ══════════════════════════════════════════════════════════════════
   MOCK UTILITY
══════════════════════════════════════════════════════════════════ */
const delay = (data, ms = 400) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

/* ══════════════════════════════════════════════════════════════════
   MOCK USERS  (used by auth.login mock)
══════════════════════════════════════════════════════════════════ */
const MOCK_USERS = {
  teacher: {
    id: "usr-t-001", name: "Dr. Smith",           email: "smith@school.edu",
    role: "teacher",     avatar: "DS", phone: "+1 555-0101", department: "Mathematics",
  },
  student: {
    id: "usr-s-001", name: "Alice Johnson",        email: "alice@school.edu",
    role: "student",     avatar: "AJ", phone: "+1 555-0201", department: "Grade 10 – A",
  },
  parent: {
    id: "usr-p-001", name: "Mr. Robert Johnson",   email: "robert@gmail.com",
    role: "parent",      avatar: "RJ", phone: "+1 555-0301", department: "Parent of Alice Johnson",
  },
  coordinator: {
    id: "usr-c-001", name: "Ms. Patricia Lane",    email: "p.lane@school.edu",
    role: "coordinator", avatar: "PL", phone: "+1 555-0401", department: "Administration",
  },
};

/* ══════════════════════════════════════════════════════════════════
   ░░░  MOCK API  (top section)
   Mirrors the exact shape of the real API below.
   USE_MOCK = true → these functions are called instead of real API.
══════════════════════════════════════════════════════════════════ */
export const MOCK = {

  /* ── AUTH ─────────────────────────────────────────────────────── */
  auth: {
    login: ({ username }) => {
      const user = MOCK_USERS[username];
      if (!user) return Promise.reject(new Error("Invalid username. Use: teacher | student | parent | coordinator"));
      return delay({ token: `mock-token-${user.role}`, expiresIn: 86400, user });
    },
    logout:       () => delay({ success: true }),
    refreshToken: () => delay({ token: "mock-refreshed-token" }),
  },

  /* ── TEACHER ──────────────────────────────────────────────────── */
  teacher: {
    /* Timetable */
    getTimetable:         (teacherId)       => delay({ teacherId, entries: [] }),
    getClassTimetable:    (classId)         => delay({ classId,   entries: [] }),
    getRoomTimetable:     (roomId)          => delay({ roomId,    entries: [] }),
    createTimetableEntry: (data)            => delay({ id: `tt-${Date.now()}`, ...data }),
    updateTimetableEntry: (id, data)        => delay({ id, ...data }),
    deleteTimetableEntry: (id)              => delay({ success: true, id }),

    /* Homework */
    getHomeworks:         ()                => delay([
      { id: "hw-001", title: "Chapter 5 Exercises", subject: "Mathematics", className: "10A", dueDate: "2024-03-25", status: "published", totalStudents: 10, submitted: 7 },
      { id: "hw-002", title: "Essay on Climate",    subject: "English",     className: "10B", dueDate: "2024-03-28", status: "draft",     totalStudents: 12, submitted: 0 },
    ]),
    assignHomework:       (data)            => delay({ id: `hw-${Date.now()}`, ...data, status: "draft" }),
    updateHomework:       (id, data)        => delay({ id, ...data }),
    deleteHomework:       (id)              => delay({ success: true, id }),
    validateHomework:     (id, _data)       => delay({ id, valid: true, errors: [] }),
    publishHomework:      (id)              => delay({ id, status: "published" }),

    /* Submissions */
    getSubmissions:       (hwId)            => delay([
      { id: "sub-001", hwId, studentId: "s-001", studentName: "Alice Johnson", avatar: "AJ", status: "pending",  marks: null, maxMarks: 20, submittedAt: "2024-03-20 09:15", fileUrl: "alice_hw.pdf",  remarks: "" },
      { id: "sub-002", hwId, studentId: "s-002", studentName: "Bob Smith",     avatar: "BS", status: "approved", marks: 18,   maxMarks: 20, submittedAt: "2024-03-20 10:30", fileUrl: "bob_hw.pdf",    remarks: "Well done!" },
    ]),
    gradeSubmission:      (subId, data)     => delay({ subId, ...data, status: "approved" }),
    approveSubmission:    (subId)           => delay({ subId, status: "approved" }),
    rejectSubmission:     (subId, data)     => delay({ subId, status: "rejected", ...data }),

    /* Attendance */
    getAttendanceForClass:(classId, date)   => delay({ classId, date, records: [] }),
    saveAttendance:       (data)            => delay({ success: true, saved: data?.records?.length ?? 0 }),

    /* Marks */
    getMarksForClass:     (classId, examId) => delay({ classId, examId, records: [] }),
    saveMarks:            (_data)           => delay({ success: true }),
    publishMarks:         (classId, examId) => delay({ success: true, classId, examId }),

    /* Messaging / Chat */
    getChatThreads:       ()                => delay([]),
    getMessages:          (threadId)        => delay({ threadId, messages: [] }),
    sendMessage:          (threadId, data)  => delay({ id: `msg-${Date.now()}`, threadId, ...data }),
    createThread:         (data)            => delay({ id: `thr-${Date.now()}`, ...data }),

    /* Reports */
    getStudentReport:     (studentId)       => delay({ studentId, marks: [], attendance: {} }),

    /* Leave Requests */
    getLeaveRequests:     ()                => delay([]),
    createLeaveRequest:   (data)            => delay({ id: `lr-${Date.now()}`, ...data, status: "pending" }),
  },

  /* ── STUDENT ──────────────────────────────────────────────────── */
  student: {
    getProfile:               (id)                     => delay({ id, name: "Alice Johnson", class: "10A", roll: "S-1042", section: "A" }),
    getTimetable:             (studentId)               => delay({ studentId, entries: [] }),
    getHomeworks:             (_studentId)              => delay([
      { id: "hw-001", title: "Chapter 5 Exercises", subject: "Mathematics", dueDate: "2024-03-25", status: "pending",   maxMarks: 20 },
      { id: "hw-002", title: "Biology Lab Report",  subject: "Biology",     dueDate: "2024-03-22", status: "submitted", maxMarks: 15 },
      { id: "hw-003", title: "History Essay",       subject: "History",     dueDate: "2024-03-18", status: "reviewed",  marks: 17, maxMarks: 20 },
    ]),
    submitHomework:           (id, _formData)            => delay({ id, status: "submitted", submittedAt: new Date().toISOString() }),
    getHomeworkDetail:        (id)                       => delay({ id }),
    getAttendance:            (studentId, month, year)   => delay({ studentId, month, year, records: {}, percentage: 92 }),
    getMarks:                 (_studentId)               => delay([]),
    getReportCard:            (studentId)                => delay({ studentId, marks: [], grade: "A", percentage: 87 }),
    getChatThreads:           ()                         => delay([]),
    getMessages:              (threadId)                 => delay({ threadId, messages: [] }),
    sendMessage:              (threadId, data)           => delay({ id: `msg-${Date.now()}`, threadId, ...data }),
    getNotifications:         ()                         => delay([]),
    markNotificationRead:     (id)                       => delay({ id, read: true }),
    markAllNotificationsRead: ()                         => delay({ success: true }),
  },

  /* ── PARENT ───────────────────────────────────────────────────── */
  parent: {
    getChildProfile:      (childId)                  => delay({ id: childId, name: "Alice Johnson", class: "10A", roll: "S-1042" }),
    getChildTimetable:    (studentId)                => delay({ studentId, entries: [] }),
    getChildHomework:     (_studentId)               => delay([]),
    getChildAttendance:   (studentId, month, year)   => delay({ studentId, month, year, records: {} }),
    getChildMarks:        (_studentId)               => delay([]),
    getReportCard:        (studentId)                => delay({ studentId, marks: [], grade: "A", percentage: 87 }),
    getChatThreads:       ()                         => delay([]),
    getMessages:          (threadId)                 => delay({ threadId, messages: [] }),
    sendMessage:          (threadId, data)           => delay({ id: `msg-${Date.now()}`, threadId, ...data }),
    createThread:         (data)                     => delay({ id: `thr-${Date.now()}`, ...data }),
    getSupportTickets:    ()                         => delay([
      { id: "tkt-001", title: "Fee Payment Clarification",    category: "Finance",    status: "resolved",    priority: "medium", createdAt: "2024-03-10", updatedAt: "2024-03-12", description: "Need clarification on Term 2 fee.",    response: "Term 2 fee of $450 is due March 31." },
      { id: "tkt-002", title: "Bus Route Change Request",     category: "Transport",  status: "in-progress", priority: "low",    createdAt: "2024-03-18", updatedAt: "2024-03-20", description: "Change Alice pickup point.",           response: "Forwarded to transport coordinator." },
      { id: "tkt-003", title: "Medical Leave Regularization", category: "Attendance", status: "open",        priority: "high",   createdAt: "2024-03-22", updatedAt: "2024-03-22", description: "Alice absent Mar 8-10 due to fever.", response: "" },
    ]),
    getTicketDetail:      (id)                       => delay({ id }),
    createSupportTicket:  (data)                     => delay({ id: `tkt-${Date.now()}`, ...data, status: "open", createdAt: new Date().toISOString() }),
    updateSupportTicket:  (id, data)                 => delay({ id, ...data }),
    getNotifications:     ()                         => delay([]),
    markNotificationRead: (id)                       => delay({ id, read: true }),
  },

  /* ── COORDINATOR ──────────────────────────────────────────────── */
  coordinator: {
    getClasses:           ()                         => delay([]),
    getClassDetail:       (id)                       => delay({ id }),
    getAllStudents:        ()                         => delay([]),
    getStudentDetail:     (id)                       => delay({ id }),
    getAllHomeworks:       ()                         => delay([]),
    approveHomework:      (id, data)                 => delay({ id, status: "approved", ...data }),
    rejectHomework:       (id, data)                 => delay({ id, status: "rejected", ...data }),
    getSchoolReports:     ()                         => delay({ attendance: {}, performance: {} }),
    getStudentReport:     (studentId)                => delay({ studentId, marks: [] }),
    getAttendanceReport:  (_classId)                 => delay({ records: [] }),
    getAnalytics:         ()                         => delay({ stats: {} }),
    getSchoolAttendance:  (date)                     => delay({ date, byClass: [] }),
    getClassAttendance:   (classId, date)            => delay({ classId, date, records: [] }),
    getAllSupportTickets:  ()                         => delay([]),
    resolveTicket:        (id, data)                 => delay({ id, status: "resolved", ...data }),
    updateTicketStatus:   (id, status)               => delay({ id, status }),
    getSupportRecipients: ()                         => delay([]),
    getTeachers:          ()                         => delay([]),
    getTeacherActivity:   (teacherId)                => delay({ teacherId, activity: [] }),
    sendAnnouncement:     (data)                     => delay({ id: `ann-${Date.now()}`, ...data }),
    getChatThreads:       ()                         => delay([]),
  },
};

/* ══════════════════════════════════════════════════════════════════
   ░░░  REAL API CALLS  (bottom section)
   USE_MOCK = false → these functions call the live backend.
   Change ONLY BASE_URL at the top to switch environments.
══════════════════════════════════════════════════════════════════ */
export const API = {

  /* ── AUTH ─────────────────────────────────────────────────────── */
  auth: {
    login:        (data) => USE_MOCK ? MOCK.auth.login(data)   : api.post("/auth/login", data),
    logout:       ()     => USE_MOCK ? MOCK.auth.logout()      : api.post("/auth/logout"),
    refreshToken: ()     => USE_MOCK ? MOCK.auth.refreshToken(): api.post("/auth/refresh"),
  },

  /* ── TEACHER ──────────────────────────────────────────────────── */
  teacher: {
    /* Timetable */
    getTimetable:         (teacherId)        => USE_MOCK ? MOCK.teacher.getTimetable(teacherId)              : api.get(`/timetables/teacher/${teacherId}`),
    getClassTimetable:    (classId)          => USE_MOCK ? MOCK.teacher.getClassTimetable(classId)           : api.get(`/timetables/classes/${classId}`),
    getRoomTimetable:     (roomId)           => USE_MOCK ? MOCK.teacher.getRoomTimetable(roomId)             : api.get(`/timetables/rooms/${roomId}`),
    createTimetableEntry: (data)             => USE_MOCK ? MOCK.teacher.createTimetableEntry(data)           : api.post("/timetables", data),
    updateTimetableEntry: (id, data)         => USE_MOCK ? MOCK.teacher.updateTimetableEntry(id, data)       : api.put(`/timetables/${id}`, data),
    deleteTimetableEntry: (id)               => USE_MOCK ? MOCK.teacher.deleteTimetableEntry(id)             : api.delete(`/timetables/${id}`),

    /* Homework */
    getHomeworks:         ()                 => USE_MOCK ? MOCK.teacher.getHomeworks()                       : api.get("/homeworks"),
    assignHomework:       (data)             => USE_MOCK ? MOCK.teacher.assignHomework(data)                 : api.post("/homeworks", data),
    updateHomework:       (id, data)         => USE_MOCK ? MOCK.teacher.updateHomework(id, data)             : api.put(`/homeworks/${id}`, data),
    deleteHomework:       (id)               => USE_MOCK ? MOCK.teacher.deleteHomework(id)                   : api.delete(`/homeworks/${id}`),
    validateHomework:     (id, data)         => USE_MOCK ? MOCK.teacher.validateHomework(id, data)           : api.post(`/homeworks/${id}/validate`, data),
    publishHomework:      (id)               => USE_MOCK ? MOCK.teacher.publishHomework(id)                  : api.post(`/homeworks/${id}/publish`),

    /* Submissions */
    getSubmissions:       (hwId)             => USE_MOCK ? MOCK.teacher.getSubmissions(hwId)                 : api.get(`/homeworks/${hwId}/submissions`),
    gradeSubmission:      (subId, data)      => USE_MOCK ? MOCK.teacher.gradeSubmission(subId, data)         : api.put(`/homeworks/submissions/${subId}/grade`, data),
    approveSubmission:    (subId)            => USE_MOCK ? MOCK.teacher.approveSubmission(subId)             : api.put(`/homeworks/submissions/${subId}/approve`),
    rejectSubmission:     (subId, data)      => USE_MOCK ? MOCK.teacher.rejectSubmission(subId, data)        : api.put(`/homeworks/submissions/${subId}/reject`, data),

    /* Attendance */
    getAttendanceForClass:(classId, date)    => USE_MOCK ? MOCK.teacher.getAttendanceForClass(classId, date) : api.get(`/attendance/classes/${classId}`, { params: { date } }),
    saveAttendance:       (data)             => USE_MOCK ? MOCK.teacher.saveAttendance(data)                 : api.post("/attendance", data),

    /* Marks */
    getMarksForClass:     (classId, examId)  => USE_MOCK ? MOCK.teacher.getMarksForClass(classId, examId)    : api.get(`/marks/classes/${classId}`, { params: { examId } }),
    saveMarks:            (data)             => USE_MOCK ? MOCK.teacher.saveMarks(data)                      : api.post("/marks", data),
    publishMarks:         (classId, examId)  => USE_MOCK ? MOCK.teacher.publishMarks(classId, examId)        : api.post("/marks/publish", { classId, examId }),

    /* Messaging */
    getChatThreads:       ()                 => USE_MOCK ? MOCK.teacher.getChatThreads()                     : api.get("/chats/threads"),
    getMessages:          (threadId)         => USE_MOCK ? MOCK.teacher.getMessages(threadId)                : api.get(`/chats/threads/${threadId}/messages`),
    sendMessage:          (threadId, data)   => USE_MOCK ? MOCK.teacher.sendMessage(threadId, data)          : api.post(`/chats/threads/${threadId}/messages`, data),
    createThread:         (data)             => USE_MOCK ? MOCK.teacher.createThread(data)                   : api.post("/chats/threads", data),

    /* Reports */
    getStudentReport:     (studentId)        => USE_MOCK ? MOCK.teacher.getStudentReport(studentId)          : api.get(`/reports/students/${studentId}`),

    /* Leave Requests */
    getLeaveRequests:     ()                 => USE_MOCK ? MOCK.teacher.getLeaveRequests()                   : api.get("/leave-requests"),
    createLeaveRequest:   (data)             => USE_MOCK ? MOCK.teacher.createLeaveRequest(data)             : api.post("/leave-requests", data),
  },

  /* ── STUDENT ──────────────────────────────────────────────────── */
  student: {
    getProfile:               (id)                    => USE_MOCK ? MOCK.student.getProfile(id)                        : api.get(`/students/${id}`),
    getTimetable:             (studentId)              => USE_MOCK ? MOCK.student.getTimetable(studentId)               : api.get(`/timetables/student/${studentId}`),
    getHomeworks:             (studentId)              => USE_MOCK ? MOCK.student.getHomeworks(studentId)               : api.get(`/homeworks/student/${studentId}`),
    submitHomework:           (id, formData)           => USE_MOCK ? MOCK.student.submitHomework(id, formData)          : api.post(`/homeworks/${id}/submit`, formData, { headers: { "Content-Type": "multipart/form-data" } }),
    getHomeworkDetail:        (id)                     => USE_MOCK ? MOCK.student.getHomeworkDetail(id)                 : api.get(`/homeworks/${id}`),
    getAttendance:            (studentId, month, year) => USE_MOCK ? MOCK.student.getAttendance(studentId, month, year) : api.get(`/attendance/student/${studentId}`, { params: { month, year } }),
    getMarks:                 (studentId)              => USE_MOCK ? MOCK.student.getMarks(studentId)                   : api.get(`/marks/student/${studentId}`),
    getReportCard:            (studentId)              => USE_MOCK ? MOCK.student.getReportCard(studentId)              : api.get(`/reports/students/${studentId}/report-card`),
    getChatThreads:           ()                       => USE_MOCK ? MOCK.student.getChatThreads()                      : api.get("/chats/threads"),
    getMessages:              (threadId)               => USE_MOCK ? MOCK.student.getMessages(threadId)                 : api.get(`/chats/threads/${threadId}/messages`),
    sendMessage:              (threadId, data)         => USE_MOCK ? MOCK.student.sendMessage(threadId, data)           : api.post(`/chats/threads/${threadId}/messages`, data),
    getNotifications:         ()                       => USE_MOCK ? MOCK.student.getNotifications()                    : api.get("/notifications"),
    markNotificationRead:     (id)                     => USE_MOCK ? MOCK.student.markNotificationRead(id)              : api.put(`/notifications/${id}/read`),
    markAllNotificationsRead: ()                       => USE_MOCK ? MOCK.student.markAllNotificationsRead()             : api.put("/notifications/read-all"),
  },

  /* ── PARENT ───────────────────────────────────────────────────── */
  parent: {
    getChildProfile:      (childId)                    => USE_MOCK ? MOCK.parent.getChildProfile(childId)               : api.get(`/students/${childId}`),
    getChildTimetable:    (studentId)                  => USE_MOCK ? MOCK.parent.getChildTimetable(studentId)           : api.get(`/timetables/student/${studentId}`),
    getChildHomework:     (studentId)                  => USE_MOCK ? MOCK.parent.getChildHomework(studentId)            : api.get(`/homeworks/student/${studentId}`),
    getChildAttendance:   (studentId, month, year)     => USE_MOCK ? MOCK.parent.getChildAttendance(studentId, month, year) : api.get(`/attendance/student/${studentId}`, { params: { month, year } }),
    getChildMarks:        (studentId)                  => USE_MOCK ? MOCK.parent.getChildMarks(studentId)               : api.get(`/marks/student/${studentId}`),
    getReportCard:        (studentId)                  => USE_MOCK ? MOCK.parent.getReportCard(studentId)               : api.get(`/reports/students/${studentId}/report-card`),
    getChatThreads:       ()                           => USE_MOCK ? MOCK.parent.getChatThreads()                       : api.get("/chats/threads"),
    getMessages:          (threadId)                   => USE_MOCK ? MOCK.parent.getMessages(threadId)                  : api.get(`/chats/threads/${threadId}/messages`),
    sendMessage:          (threadId, data)             => USE_MOCK ? MOCK.parent.sendMessage(threadId, data)            : api.post(`/chats/threads/${threadId}/messages`, data),
    createThread:         (data)                       => USE_MOCK ? MOCK.parent.createThread(data)                     : api.post("/chats/threads", data),
    getSupportTickets:    ()                           => USE_MOCK ? MOCK.parent.getSupportTickets()                    : api.get("/support/tickets"),
    getTicketDetail:      (id)                         => USE_MOCK ? MOCK.parent.getTicketDetail(id)                    : api.get(`/support/tickets/${id}`),
    createSupportTicket:  (data)                       => USE_MOCK ? MOCK.parent.createSupportTicket(data)              : api.post("/support/tickets", data),
    updateSupportTicket:  (id, data)                   => USE_MOCK ? MOCK.parent.updateSupportTicket(id, data)          : api.put(`/support/tickets/${id}`, data),
    getNotifications:     ()                           => USE_MOCK ? MOCK.parent.getNotifications()                     : api.get("/notifications"),
    markNotificationRead: (id)                         => USE_MOCK ? MOCK.parent.markNotificationRead(id)               : api.put(`/notifications/${id}/read`),
  },

  /* ── COORDINATOR ──────────────────────────────────────────────── */
  coordinator: {
    getClasses:           ()                           => USE_MOCK ? MOCK.coordinator.getClasses()                      : api.get("/classes"),
    getClassDetail:       (id)                         => USE_MOCK ? MOCK.coordinator.getClassDetail(id)                : api.get(`/classes/${id}`),
    getAllStudents:        ()                           => USE_MOCK ? MOCK.coordinator.getAllStudents()                   : api.get("/students"),
    getStudentDetail:     (id)                         => USE_MOCK ? MOCK.coordinator.getStudentDetail(id)              : api.get(`/students/${id}`),
    getAllHomeworks:       ()                           => USE_MOCK ? MOCK.coordinator.getAllHomeworks()                  : api.get("/homeworks"),
    approveHomework:      (id, data)                   => USE_MOCK ? MOCK.coordinator.approveHomework(id, data)         : api.put(`/homeworks/${id}/approve`, data),
    rejectHomework:       (id, data)                   => USE_MOCK ? MOCK.coordinator.rejectHomework(id, data)          : api.put(`/homeworks/${id}/reject`, data),
    getSchoolReports:     ()                           => USE_MOCK ? MOCK.coordinator.getSchoolReports()                : api.get("/reports"),
    getStudentReport:     (studentId)                  => USE_MOCK ? MOCK.coordinator.getStudentReport(studentId)       : api.get(`/reports/students/${studentId}`),
    getAttendanceReport:  (classId)                    => USE_MOCK ? MOCK.coordinator.getAttendanceReport(classId)      : api.get("/reports/attendance", { params: { classId } }),
    getAnalytics:         ()                           => USE_MOCK ? MOCK.coordinator.getAnalytics()                    : api.get("/reports/analytics"),
    getSchoolAttendance:  (date)                       => USE_MOCK ? MOCK.coordinator.getSchoolAttendance(date)         : api.get("/attendance/school", { params: { date } }),
    getClassAttendance:   (classId, date)              => USE_MOCK ? MOCK.coordinator.getClassAttendance(classId, date) : api.get(`/attendance/classes/${classId}`, { params: { date } }),
    getAllSupportTickets:  ()                           => USE_MOCK ? MOCK.coordinator.getAllSupportTickets()             : api.get("/support/tickets"),
    resolveTicket:        (id, data)                   => USE_MOCK ? MOCK.coordinator.resolveTicket(id, data)           : api.put(`/support/tickets/${id}/resolve`, data),
    updateTicketStatus:   (id, status)                 => USE_MOCK ? MOCK.coordinator.updateTicketStatus(id, status)    : api.put(`/support/tickets/${id}/status`, { status }),
    getSupportRecipients: ()                           => USE_MOCK ? MOCK.coordinator.getSupportRecipients()             : api.get("/support/recipients"),
    getTeachers:          ()                           => USE_MOCK ? MOCK.coordinator.getTeachers()                     : api.get("/teachers"),
    getTeacherActivity:   (teacherId)                  => USE_MOCK ? MOCK.coordinator.getTeacherActivity(teacherId)     : api.get(`/teachers/${teacherId}/activity`),
    sendAnnouncement:     (data)                       => USE_MOCK ? MOCK.coordinator.sendAnnouncement(data)            : api.post("/announcements", data),
    getChatThreads:       ()                           => USE_MOCK ? MOCK.coordinator.getChatThreads()                  : api.get("/chats/threads"),
  },
};

/* ══════════════════════════════════════════════════════════════════
   BACKWARD-COMPATIBLE NAMED EXPORTS
   Required by timetableService.js dynamic imports:
     const { getClassTimetable } = await import("../api/Api.jsx")
══════════════════════════════════════════════════════════════════ */
export const getClassTimetable     = (classId)   => API.teacher.getClassTimetable(classId);
export const getTeacherTimetable   = (teacherId) => API.teacher.getTimetable(teacherId);
export const getRoomTimetable      = (roomId)    => API.teacher.getRoomTimetable(roomId);
export const getTimetableConflicts = (classId)   => api.get(`/timetables/classes/${classId}/conflicts`);
export const getGeneralSettings    = ()          => api.get("/settings/general");
export const getClasses            = ()          => API.coordinator.getClasses();
export const getBuildings          = ()          => api.get("/buildings");
export const getTimeSlots          = ()          => api.get("/time-slots");
export const getTeachers           = ()          => API.coordinator.getTeachers();
export const getRooms              = ()          => api.get("/rooms");

/* ── Default export for: import API from "@/api/Api" ── */
export default API;