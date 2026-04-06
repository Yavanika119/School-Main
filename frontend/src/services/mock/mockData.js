/**
 * ✅ SINGLE-POINT MOCK DATA — ALL MODULE MOCKS LIVE HERE
 * Change USE_MOCK in dataSource.js to toggle real API vs mock.
 */

/* ── General Settings ─────────────────────────────────── */
export const mockGeneralSettings = {
  schoolName: "EduManage Academy",
  academicYear: "2023-24",
  totalHours: 40,
  workingDays: ["MON", "TUE", "WED", "THU", "FRI", "SAT"],
};

/* ── Classes / Grades ─────────────────────────────────── */
export const mockClasses = [
  { id: "cls-uuid-9A",  label: "Grade 9 – Section A"  },
  { id: "cls-uuid-10A", label: "Grade 10 – Section A" },
  { id: "cls-uuid-10B", label: "Grade 10 – Section B" },
  { id: "cls-uuid-11A", label: "Grade 11 – Section A" },
];

/* ── Buildings ────────────────────────────────────────── */
export const mockBuildings = [
  { id: "bld-main",    label: "Main Building"  },
  { id: "bld-science", label: "Science Block"  },
  { id: "bld-arts",    label: "Arts Block"     },
];

/* ── Teachers ─────────────────────────────────────────── */
export const mockTeachers = [
  { id: "t-001", name: "Dr. Smith",   subjects: ["Mathematics"] },
  { id: "t-002", name: "Prof. Jones", subjects: ["Physics"]     },
  { id: "t-003", name: "Ms. Davis",   subjects: ["English"]     },
  { id: "t-004", name: "Mr. Wilson",  subjects: ["History"]     },
  { id: "t-005", name: "Dr. Lee",     subjects: ["Chemistry"]   },
  { id: "t-006", name: "Ms. Green",   subjects: ["Biology"]     },
  { id: "t-007", name: "Ms. Rose",    subjects: ["Art"]         },
];

/* ── Subject colour map ───────────────────────────────── */
export const SUBJECT_COLORS = {
  Mathematics: { border: "#0B79E1", bg: "#EBF5FF" },
  Physics:     { border: "#8B5CF6", bg: "#F5F3FF" },
  English:     { border: "#10B981", bg: "#ECFDF5" },
  History:     { border: "#EF4444", bg: "#FFF1F2" },
  Chemistry:   { border: "#0EA5E9", bg: "#F0F9FF" },
  Biology:     { border: "#22C55E", bg: "#F0FDF4" },
  Art:         { border: "#C98100", bg: "#FFF7ED" },
};

/* ── Rooms ────────────────────────────────────────────── */
export const mockRooms = [
  { id: "Room 101", label: "Room 101" },
  { id: "Room 104", label: "Room 104" },
  { id: "Room 205", label: "Room 205" },
  { id: "Room 303", label: "Room 303" },
  { id: "Room 305", label: "Room 305" },
  { id: "Room 402", label: "Room 402" },
  { id: "Room 403", label: "Room 403" },
  { id: "Studio A", label: "Studio A" },
];

/* ── Subjects list ────────────────────────────────────── */
export const mockSubjects = [
  "Mathematics", "Physics", "English", "History",
  "Chemistry", "Biology", "Art", "Geography", "Computer Science",
];

/* ── Time Slots (09:00 AM – 04:00 PM, Lunch 12–1 PM) ── */
export const mockTimeSlots = [
  { id: "ts-1",     start: "09:00", end: "10:00", type: "class", label: "09:00 AM" },
  { id: "ts-2",     start: "10:00", end: "11:00", type: "class", label: "10:00 AM" },
  { id: "ts-3",     start: "11:00", end: "12:00", type: "class", label: "11:00 AM" },
  { id: "ts-lunch", start: "12:00", end: "13:00", type: "break", label: "12:00 PM", breakLabel: "LUNCH BREAK  ·  12:00 PM – 01:00 PM" },
  { id: "ts-4",     start: "13:00", end: "14:00", type: "class", label: "01:00 PM" },
  { id: "ts-5",     start: "14:00", end: "15:00", type: "class", label: "02:00 PM" },
  { id: "ts-6",     start: "15:00", end: "16:00", type: "class", label: "03:00 PM" },
];

/* ── Timetable Entries (multi-class / all buildings) ─── */
export const mockTimetable = [
  /* ── Grade 10-A | Main Building ── */
  /* 09:00 AM */
  { id:"e-001", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"MON", start:"09:00", end:"10:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 402", hasConflict:false, conflictMsg:null },
  { id:"e-002", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"TUE", start:"09:00", end:"10:00", subject:"Physics",     teacher:"Prof. Jones", teacherId:"t-002", room:"Room 101", hasConflict:false, conflictMsg:null },
  { id:"e-003", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"THU", start:"09:00", end:"10:00", subject:"English",     teacher:"Ms. Davis",   teacherId:"t-003", room:"Room 305", hasConflict:false, conflictMsg:null },
  { id:"e-004", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"FRI", start:"09:00", end:"10:00", subject:"History",     teacher:"Mr. Wilson",  teacherId:"t-004", room:"Room 303", hasConflict:true,  conflictMsg:"TEACHER CONFLICT" },
  { id:"e-005", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"SAT", start:"09:00", end:"10:00", subject:"Chemistry",   teacher:"Dr. Lee",     teacherId:"t-005", room:"Room 402", hasConflict:false, conflictMsg:null },
  /* 10:00 AM */
  { id:"e-006", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"MON", start:"10:00", end:"11:00", subject:"Biology",     teacher:"Ms. Green",   teacherId:"t-006", room:"Room 104", hasConflict:false, conflictMsg:null },
  { id:"e-007", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"TUE", start:"10:00", end:"11:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 403", hasConflict:false, conflictMsg:null },
  { id:"e-008", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"WED", start:"10:00", end:"11:00", subject:"Chemistry",   teacher:"Dr. Lee",     teacherId:"t-005", room:"Room 403", hasConflict:false, conflictMsg:null },
  { id:"e-009", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"FRI", start:"10:00", end:"11:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 402", hasConflict:false, conflictMsg:null },
  { id:"e-010", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"SAT", start:"10:00", end:"11:00", subject:"Physics",     teacher:"Prof. Jones", teacherId:"t-002", room:"Room 101", hasConflict:false, conflictMsg:null },
  /* 11:00 AM */
  { id:"e-011", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"TUE", start:"11:00", end:"12:00", subject:"English",     teacher:"Ms. Davis",   teacherId:"t-003", room:"Room 205", hasConflict:false, conflictMsg:null },
  { id:"e-012", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"WED", start:"11:00", end:"12:00", subject:"Biology",     teacher:"Ms. Green",   teacherId:"t-006", room:"Room 104", hasConflict:false, conflictMsg:null },
  { id:"e-013", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"THU", start:"11:00", end:"12:00", subject:"Art",         teacher:"Ms. Rose",    teacherId:"t-007", room:"Studio A", hasConflict:false, conflictMsg:null },
  { id:"e-014", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"FRI", start:"11:00", end:"12:00", subject:"Physics",     teacher:"Prof. Jones", teacherId:"t-002", room:"Room 101", hasConflict:false, conflictMsg:null },
  { id:"e-015", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"SAT", start:"11:00", end:"12:00", subject:"English",     teacher:"Ms. Davis",   teacherId:"t-003", room:"Room 205", hasConflict:false, conflictMsg:null },
  /* 01:00 PM */
  { id:"e-016", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"MON", start:"13:00", end:"14:00", subject:"History",     teacher:"Mr. Wilson",  teacherId:"t-004", room:"Room 303", hasConflict:false, conflictMsg:null },
  { id:"e-017", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"WED", start:"13:00", end:"14:00", subject:"Art",         teacher:"Ms. Rose",    teacherId:"t-007", room:"Studio A", hasConflict:false, conflictMsg:null },
  { id:"e-018", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"THU", start:"13:00", end:"14:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 402", hasConflict:false, conflictMsg:null },
  { id:"e-019", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"FRI", start:"13:00", end:"14:00", subject:"Biology",     teacher:"Ms. Green",   teacherId:"t-006", room:"Room 104", hasConflict:false, conflictMsg:null },
  /* 02:00 PM */
  { id:"e-020", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"MON", start:"14:00", end:"15:00", subject:"Chemistry",   teacher:"Dr. Lee",     teacherId:"t-005", room:"Room 403", hasConflict:false, conflictMsg:null },
  { id:"e-021", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"TUE", start:"14:00", end:"15:00", subject:"History",     teacher:"Mr. Wilson",  teacherId:"t-004", room:"Room 303", hasConflict:false, conflictMsg:null },
  { id:"e-022", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"THU", start:"14:00", end:"15:00", subject:"English",     teacher:"Ms. Davis",   teacherId:"t-003", room:"Room 305", hasConflict:false, conflictMsg:null },
  { id:"e-023", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"SAT", start:"14:00", end:"15:00", subject:"Biology",     teacher:"Ms. Green",   teacherId:"t-006", room:"Room 104", hasConflict:false, conflictMsg:null },
  /* 03:00 PM */
  { id:"e-024", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"MON", start:"15:00", end:"16:00", subject:"Physics",     teacher:"Prof. Jones", teacherId:"t-002", room:"Room 101", hasConflict:false, conflictMsg:null },
  { id:"e-025", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"WED", start:"15:00", end:"16:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 402", hasConflict:false, conflictMsg:null },
  { id:"e-026", classId:"cls-uuid-10A", className:"Grade 10 – A", building:"bld-main", day:"FRI", start:"15:00", end:"16:00", subject:"Art",         teacher:"Ms. Rose",    teacherId:"t-007", room:"Studio A", hasConflict:false, conflictMsg:null },

  /* ── Grade 9-A | Main Building (for Teacher/Room views) ── */
  { id:"e-101", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"MON", start:"09:00", end:"10:00", subject:"English",     teacher:"Ms. Davis",   teacherId:"t-003", room:"Room 305", hasConflict:false, conflictMsg:null },
  { id:"e-102", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"MON", start:"10:00", end:"11:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 403", hasConflict:false, conflictMsg:null },
  { id:"e-103", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"TUE", start:"09:00", end:"10:00", subject:"Biology",     teacher:"Ms. Green",   teacherId:"t-006", room:"Room 104", hasConflict:false, conflictMsg:null },
  { id:"e-104", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"WED", start:"09:00", end:"10:00", subject:"Physics",     teacher:"Prof. Jones", teacherId:"t-002", room:"Room 101", hasConflict:false, conflictMsg:null },
  { id:"e-105", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"THU", start:"09:00", end:"10:00", subject:"Chemistry",   teacher:"Dr. Lee",     teacherId:"t-005", room:"Room 403", hasConflict:false, conflictMsg:null },
  { id:"e-106", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"FRI", start:"09:00", end:"10:00", subject:"Art",         teacher:"Ms. Rose",    teacherId:"t-007", room:"Studio A", hasConflict:false, conflictMsg:null },
  { id:"e-107", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"SAT", start:"09:00", end:"10:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 402", hasConflict:false, conflictMsg:null },
  { id:"e-108", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"MON", start:"13:00", end:"14:00", subject:"History",     teacher:"Mr. Wilson",  teacherId:"t-004", room:"Room 303", hasConflict:false, conflictMsg:null },
  { id:"e-109", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"TUE", start:"14:00", end:"15:00", subject:"English",     teacher:"Ms. Davis",   teacherId:"t-003", room:"Room 205", hasConflict:false, conflictMsg:null },
  { id:"e-110", classId:"cls-uuid-9A", className:"Grade 9 – A", building:"bld-main", day:"WED", start:"14:00", end:"15:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 402", hasConflict:false, conflictMsg:null },

  /* ── Grade 11-A | Science Block (for Room/Building views) ── */
  { id:"e-201", classId:"cls-uuid-11A", className:"Grade 11 – A", building:"bld-science", day:"MON", start:"09:00", end:"10:00", subject:"Physics",     teacher:"Prof. Jones", teacherId:"t-002", room:"Room 101", hasConflict:false, conflictMsg:null },
  { id:"e-202", classId:"cls-uuid-11A", className:"Grade 11 – A", building:"bld-science", day:"TUE", start:"09:00", end:"10:00", subject:"Chemistry",   teacher:"Dr. Lee",     teacherId:"t-005", room:"Room 403", hasConflict:false, conflictMsg:null },
  { id:"e-203", classId:"cls-uuid-11A", className:"Grade 11 – A", building:"bld-science", day:"WED", start:"10:00", end:"11:00", subject:"Biology",     teacher:"Ms. Green",   teacherId:"t-006", room:"Room 104", hasConflict:false, conflictMsg:null },
  { id:"e-204", classId:"cls-uuid-11A", className:"Grade 11 – A", building:"bld-science", day:"THU", start:"11:00", end:"12:00", subject:"Mathematics", teacher:"Dr. Smith",   teacherId:"t-001", room:"Room 402", hasConflict:false, conflictMsg:null },
  { id:"e-205", classId:"cls-uuid-11A", className:"Grade 11 – A", building:"bld-science", day:"FRI", start:"14:00", end:"15:00", subject:"Physics",     teacher:"Prof. Jones", teacherId:"t-002", room:"Room 101", hasConflict:false, conflictMsg:null },
  { id:"e-206", classId:"cls-uuid-11A", className:"Grade 11 – A", building:"bld-science", day:"SAT", start:"13:00", end:"14:00", subject:"Chemistry",   teacher:"Dr. Lee",     teacherId:"t-005", room:"Room 403", hasConflict:false, conflictMsg:null },
];

/* ── Conflict list ────────────────────────────────────── */
export const mockConflicts = [
  {
    id: "conf-001",
    teacherName: "Mr. Wilson",
    conflictClass: "Grade 11 – Section B",
    day: "Friday",
    time: "08:00 AM",
    entryId: "e-004",
  },
];

/* ── Timetable Stats ──────────────────────────────────── */
export const mockStats = {
  totalHoursScheduled: 32.5,
  totalHoursRequired:  40,
};

/* ── Students (Grade 10-A) ────────────────────────────── */
export const mockStudents = [
  { id:"s-001", name:"Alice Johnson",   roll:"01", email:"alice@school.edu",   avatar:"AJ", parentName:"Mr. Robert Johnson",   parentPhone:"+1 555-0101" },
  { id:"s-002", name:"Bob Smith",       roll:"02", email:"bob@school.edu",     avatar:"BS", parentName:"Mrs. Carol Smith",      parentPhone:"+1 555-0102" },
  { id:"s-003", name:"Clara Williams",  roll:"03", email:"clara@school.edu",   avatar:"CW", parentName:"Mr. James Williams",    parentPhone:"+1 555-0103" },
  { id:"s-004", name:"David Brown",     roll:"04", email:"david@school.edu",   avatar:"DB", parentName:"Mrs. Susan Brown",      parentPhone:"+1 555-0104" },
  { id:"s-005", name:"Emma Davis",      roll:"05", email:"emma@school.edu",    avatar:"ED", parentName:"Mr. Michael Davis",     parentPhone:"+1 555-0105" },
  { id:"s-006", name:"Felix Garcia",    roll:"06", email:"felix@school.edu",   avatar:"FG", parentName:"Mrs. Linda Garcia",     parentPhone:"+1 555-0106" },
  { id:"s-007", name:"Grace Martinez",  roll:"07", email:"grace@school.edu",   avatar:"GM", parentName:"Mr. Carlos Martinez",   parentPhone:"+1 555-0107" },
  { id:"s-008", name:"Henry Wilson",    roll:"08", email:"henry@school.edu",   avatar:"HW", parentName:"Mrs. Patricia Wilson",  parentPhone:"+1 555-0108" },
  { id:"s-009", name:"Isla Anderson",   roll:"09", email:"isla@school.edu",    avatar:"IA", parentName:"Mr. Thomas Anderson",   parentPhone:"+1 555-0109" },
  { id:"s-010", name:"Jack Taylor",     roll:"10", email:"jack@school.edu",    avatar:"JT", parentName:"Mrs. Barbara Taylor",   parentPhone:"+1 555-0110" },
];

/* ── Dashboard — Today's Schedule ────────────────────── */
export const mockTodaySchedule = [
  { id:"ts-d1", time:"09:00 AM", subject:"Mathematics", class:"Grade 10-A", room:"Room 402", duration:"60 min", status:"completed" },
  { id:"ts-d2", time:"10:00 AM", subject:"Biology",     class:"Grade 10-A", room:"Room 104", duration:"60 min", status:"completed" },
  { id:"ts-d3", time:"11:00 AM", subject:"Physics",     class:"Grade 10-B", room:"Room 101", duration:"60 min", status:"upcoming"  },
  { id:"ts-d4", time:"12:00 PM", subject:"Lunch Break", class:"—",          room:"—",        duration:"60 min", status:"break"     },
  { id:"ts-d5", time:"01:00 PM", subject:"English",     class:"Grade 9-A",  room:"Room 305", duration:"60 min", status:"upcoming"  },
  { id:"ts-d6", time:"02:00 PM", subject:"Chemistry",   class:"Grade 10-A", room:"Room 403", duration:"60 min", status:"upcoming"  },
  { id:"ts-d7", time:"03:00 PM", subject:"History",     class:"Grade 10-B", room:"Room 303", duration:"60 min", status:"upcoming"  },
];

/* ── Dashboard — Pending Tasks ────────────────────────── */
export const mockPendingTasks = [
  { id:"pt-1", text:"Grade Mathematics midterm papers",    due:"Today",    priority:"high",   done:false },
  { id:"pt-2", text:"Review Biology lab submissions",      due:"Today",    priority:"high",   done:false },
  { id:"pt-3", text:"Upload Chapter 6 homework",           due:"Tomorrow", priority:"medium", done:false },
  { id:"pt-4", text:"Prepare monthly attendance report",   due:"Fri",      priority:"medium", done:true  },
  { id:"pt-5", text:"Parent-teacher meeting prep — Grade 10", due:"Fri",  priority:"low",    done:false },
];

/* ── Dashboard — Activity Feed ────────────────────────── */
export const mockActivityFeed = [
  { id:"af-1", icon:"📝", text:"Bob Smith submitted Chapter 5 homework",          time:"5 min ago"  },
  { id:"af-2", icon:"✅", text:"Attendance marked for Grade 10-A (Monday)",        time:"1 hr ago"   },
  { id:"af-3", icon:"📊", text:"Mid-Term marks published for Mathematics",          time:"2 hrs ago"  },
  { id:"af-4", icon:"💬", text:"New message from Mr. Robert Johnson (Alice)",       time:"3 hrs ago"  },
  { id:"af-5", icon:"🔔", text:"Homework deadline tomorrow — Physics Chapter 9",   time:"Yesterday"  },
];

/* ── Homework Assignments ─────────────────────────────── */
export const mockHomeworkList = [
  { id:"hw-001", title:"Chapter 5 — Algebraic Expressions",  subject:"Mathematics", classId:"cls-uuid-10A", className:"Grade 10-A", dueDate:"2024-03-25", assignedDate:"2024-03-18", status:"published", description:"Solve all exercises from Chapter 5 (pages 112-118). Show full working.", totalStudents:10, submitted:7 },
  { id:"hw-002", title:"Lab Report — Cell Division",          subject:"Biology",     classId:"cls-uuid-10A", className:"Grade 10-A", dueDate:"2024-03-22", assignedDate:"2024-03-17", status:"published", description:"Write a detailed lab report on mitosis and meiosis observed in the experiment.", totalStudents:10, submitted:4 },
  { id:"hw-003", title:"Essay — The Industrial Revolution",   subject:"History",     classId:"cls-uuid-10B", className:"Grade 10-B", dueDate:"2024-03-28", assignedDate:"2024-03-19", status:"draft",     description:"Write a 1000-word essay on the causes and effects of the Industrial Revolution.", totalStudents:12, submitted:0 },
  { id:"hw-004", title:"Grammar Practice — Tenses",           subject:"English",     classId:"cls-uuid-9A",  className:"Grade 9-A",  dueDate:"2024-03-20", assignedDate:"2024-03-16", status:"published", description:"Complete exercises 1-20 on pages 45-47 of the grammar workbook.", totalStudents:14, submitted:12 },
  { id:"hw-005", title:"Chapter 9 — Laws of Motion",          subject:"Physics",     classId:"cls-uuid-10A", className:"Grade 10-A", dueDate:"2024-03-30", assignedDate:"2024-03-20", status:"draft",     description:"Read Chapter 9 and answer the short-answer questions at the end.", totalStudents:10, submitted:0 },
];

/* ── Submissions ──────────────────────────────────────── */
export const mockSubmissions = [
  { id:"sub-001", hwId:"hw-001", studentId:"s-001", studentName:"Alice Johnson",  avatar:"AJ", submittedAt:"2024-03-20 09:15", fileUrl:"alice_ch5.pdf",  status:"approved",  marks:18, maxMarks:20, remarks:"Excellent work! All steps shown clearly." },
  { id:"sub-002", hwId:"hw-001", studentId:"s-002", studentName:"Bob Smith",      avatar:"BS", submittedAt:"2024-03-20 10:30", fileUrl:"bob_ch5.pdf",    status:"pending",   marks:null, maxMarks:20, remarks:"" },
  { id:"sub-003", hwId:"hw-001", studentId:"s-003", studentName:"Clara Williams", avatar:"CW", submittedAt:"2024-03-21 08:00", fileUrl:"clara_ch5.pdf",  status:"rejected",  marks:null, maxMarks:20, remarks:"Incomplete — questions 7-10 missing." },
  { id:"sub-004", hwId:"hw-001", studentId:"s-004", studentName:"David Brown",    avatar:"DB", submittedAt:"2024-03-20 14:22", fileUrl:"david_ch5.pdf",  status:"approved",  marks:16, maxMarks:20, remarks:"Good effort. Minor errors in Q3." },
  { id:"sub-005", hwId:"hw-001", studentId:"s-005", studentName:"Emma Davis",     avatar:"ED", submittedAt:"2024-03-21 11:45", fileUrl:"emma_ch5.pdf",   status:"pending",   marks:null, maxMarks:20, remarks:"" },
  { id:"sub-006", hwId:"hw-001", studentId:"s-007", studentName:"Grace Martinez", avatar:"GM", submittedAt:"2024-03-20 16:10", fileUrl:"grace_ch5.pdf",  status:"approved",  marks:19, maxMarks:20, remarks:"Perfect! Great presentation." },
  { id:"sub-007", hwId:"hw-001", studentId:"s-009", studentName:"Isla Anderson",  avatar:"IA", submittedAt:"2024-03-21 07:55", fileUrl:"isla_ch5.pdf",   status:"pending",   marks:null, maxMarks:20, remarks:"" },
  { id:"sub-008", hwId:"hw-002", studentId:"s-001", studentName:"Alice Johnson",  avatar:"AJ", submittedAt:"2024-03-19 18:30", fileUrl:"alice_lab.pdf",  status:"approved",  marks:17, maxMarks:20, remarks:"Well-structured report." },
  { id:"sub-009", hwId:"hw-002", studentId:"s-003", studentName:"Clara Williams", avatar:"CW", submittedAt:"2024-03-20 09:00", fileUrl:"clara_lab.pdf",  status:"pending",   marks:null, maxMarks:20, remarks:"" },
  { id:"sub-010", hwId:"hw-002", studentId:"s-006", studentName:"Felix Garcia",   avatar:"FG", submittedAt:"2024-03-20 10:15", fileUrl:"felix_lab.pdf",  status:"pending",   marks:null, maxMarks:20, remarks:"" },
  { id:"sub-011", hwId:"hw-002", studentId:"s-008", studentName:"Henry Wilson",   avatar:"HW", submittedAt:"2024-03-19 21:05", fileUrl:"henry_lab.pdf",  status:"approved",  marks:15, maxMarks:20, remarks:"Good observations, could improve conclusions." },
];

/* ── Exams ────────────────────────────────────────────── */
export const mockExams = [
  { id:"ex-001", name:"Mid-Term 2024",    subject:"Mathematics", classId:"cls-uuid-10A", className:"Grade 10-A", maxMarks:100, date:"2024-03-10", published:true  },
  { id:"ex-002", name:"Unit Test 2",      subject:"Biology",     classId:"cls-uuid-10A", className:"Grade 10-A", maxMarks:50,  date:"2024-03-05", published:true  },
  { id:"ex-003", name:"Monthly Test 3",   subject:"Physics",     classId:"cls-uuid-10A", className:"Grade 10-A", maxMarks:50,  date:"2024-03-12", published:false },
  { id:"ex-004", name:"Mid-Term 2024",    subject:"English",     classId:"cls-uuid-9A",  className:"Grade 9-A",  maxMarks:100, date:"2024-03-08", published:true  },
];

/* ── Marks ────────────────────────────────────────────── */
export const mockMarks = [
  { examId:"ex-001", studentId:"s-001", studentName:"Alice Johnson",  avatar:"AJ", marks:88, grade:"A"  },
  { examId:"ex-001", studentId:"s-002", studentName:"Bob Smith",      avatar:"BS", marks:72, grade:"B"  },
  { examId:"ex-001", studentId:"s-003", studentName:"Clara Williams", avatar:"CW", marks:91, grade:"A+" },
  { examId:"ex-001", studentId:"s-004", studentName:"David Brown",    avatar:"DB", marks:65, grade:"C"  },
  { examId:"ex-001", studentId:"s-005", studentName:"Emma Davis",     avatar:"ED", marks:79, grade:"B+" },
  { examId:"ex-001", studentId:"s-006", studentName:"Felix Garcia",   avatar:"FG", marks:55, grade:"D"  },
  { examId:"ex-001", studentId:"s-007", studentName:"Grace Martinez", avatar:"GM", marks:94, grade:"A+" },
  { examId:"ex-001", studentId:"s-008", studentName:"Henry Wilson",   avatar:"HW", marks:68, grade:"C+" },
  { examId:"ex-001", studentId:"s-009", studentName:"Isla Anderson",  avatar:"IA", marks:83, grade:"A-" },
  { examId:"ex-001", studentId:"s-010", studentName:"Jack Taylor",    avatar:"JT", marks:77, grade:"B"  },
];

/* ── Reports — Subject Performance ───────────────────── */
export const mockSubjectPerformance = [
  { subject:"Mathematics", average:77.2, highest:94, lowest:55, passed:9, failed:1 },
  { subject:"Biology",     average:82.5, highest:97, lowest:63, passed:10, failed:0 },
  { subject:"Physics",     average:71.8, highest:89, lowest:48, passed:8,  failed:2 },
  { subject:"English",     average:85.3, highest:98, lowest:70, passed:10, failed:0 },
  { subject:"Chemistry",   average:68.9, highest:88, lowest:42, passed:7,  failed:3 },
  { subject:"History",     average:74.1, highest:92, lowest:55, passed:9,  failed:1 },
];

/* ── Attendance Records (seeded for this week) ────────── */
export const mockAttendanceHistory = {
  "2024-03-18": { "s-001":"present","s-002":"present","s-003":"absent","s-004":"present","s-005":"late","s-006":"present","s-007":"present","s-008":"absent","s-009":"present","s-010":"present" },
  "2024-03-19": { "s-001":"present","s-002":"absent","s-003":"present","s-004":"present","s-005":"present","s-006":"late","s-007":"present","s-008":"present","s-009":"present","s-010":"present" },
  "2024-03-20": { "s-001":"present","s-002":"present","s-003":"present","s-004":"absent","s-005":"present","s-006":"present","s-007":"present","s-008":"present","s-009":"late","s-010":"present" },
};

/* ── Communication — Conversations ───────────────────── */
export const mockConversations = [
  { id:"conv-001", parentName:"Mr. Robert Johnson",   studentName:"Alice Johnson",  avatar:"RJ", unread:2, lastMsg:"How is Alice performing in Maths?",     time:"10:30 AM" },
  { id:"conv-002", parentName:"Mrs. Carol Smith",     studentName:"Bob Smith",      avatar:"CS", unread:0, lastMsg:"Thank you for the update, teacher.",       time:"Yesterday" },
  { id:"conv-003", parentName:"Mr. James Williams",   studentName:"Clara Williams", avatar:"JW", unread:1, lastMsg:"Can we schedule a meeting this week?",     time:"Yesterday" },
  { id:"conv-004", parentName:"Mrs. Susan Brown",     studentName:"David Brown",    avatar:"SB", unread:0, lastMsg:"Understood, we will work on it.",           time:"Mon" },
  { id:"conv-005", parentName:"Mr. Michael Davis",    studentName:"Emma Davis",     avatar:"MD", unread:3, lastMsg:"Emma was sick today, will submit tomorrow.", time:"9:15 AM" },
];

export const mockMessages = {
  "conv-001": [
    { id:"m1", from:"parent", text:"Hello, how is Alice performing in Maths this term?",   time:"10:25 AM" },
    { id:"m2", from:"teacher",text:"Hi Mr. Johnson! Alice is doing exceptionally well. She scored 88 in the Mid-Term.", time:"10:28 AM" },
    { id:"m3", from:"parent", text:"That's wonderful! How is her participation in class?", time:"10:30 AM" },
  ],
  "conv-002": [
    { id:"m1", from:"teacher",text:"Hello Mrs. Smith, Bob missed submitting Chapter 5 homework. Please remind him.", time:"Yesterday 3:00 PM" },
    { id:"m2", from:"parent", text:"I apologize, he was unwell. He will submit it today.", time:"Yesterday 5:30 PM" },
    { id:"m3", from:"teacher",text:"No worries, please ask him to hand it in tomorrow.", time:"Yesterday 5:35 PM" },
    { id:"m4", from:"parent", text:"Thank you for the update, teacher.", time:"Yesterday 6:00 PM" },
  ],
  "conv-003": [
    { id:"m1", from:"parent", text:"Good morning! Can we schedule a meeting this week?", time:"Yesterday 9:00 AM" },
  ],
  "conv-004": [
    { id:"m1", from:"teacher",text:"David needs extra support in Algebra. Please ensure he practices daily.", time:"Mon 2:00 PM" },
    { id:"m2", from:"parent", text:"Understood, we will work on it.", time:"Mon 7:00 PM" },
  ],
  "conv-005": [
    { id:"m1", from:"parent", text:"Emma was sick today, she will submit the lab report tomorrow.", time:"9:15 AM" },
    { id:"m2", from:"parent", text:"Also, she has a doctor's appointment at 2 PM tomorrow.", time:"9:16 AM" },
    { id:"m3", from:"parent", text:"Please let us know if there's anything else we should be aware of.", time:"9:17 AM" },
  ],
};

/* ── Teacher Notifications ────────────────────────────── */
export const mockNotifications = [
  { id:"n-001", type:"submission", icon:"📝", text:"7 new submissions for Chapter 5 homework",        time:"5 min ago",  read:false },
  { id:"n-002", type:"message",    icon:"💬", text:"New message from Mr. Robert Johnson (Alice)",     time:"30 min ago", read:false },
  { id:"n-003", type:"deadline",   icon:"⏰", text:"Physics Chapter 9 homework due in 2 days",        time:"1 hr ago",   read:true  },
  { id:"n-004", type:"message",    icon:"💬", text:"New message from Mr. Michael Davis (Emma)",       time:"2 hrs ago",  read:false },
  { id:"n-005", type:"system",     icon:"🔔", text:"Monthly attendance report due this Friday",       time:"Yesterday",  read:true  },
];

/* ════════════════════════════════════════════════════════
   STUDENT MODULE MOCK DATA
   Current student: Alice Johnson (s-001) | Grade 10-A
   ════════════════════════════════════════════════════════ */

/* ── Current Student Profile ──────────────────────────── */
export const mockCurrentStudent = {
  id:            "s-001",
  name:          "Alice Johnson",
  roll:          "10A-001",
  email:         "alice.johnson@school.edu",
  phone:         "+1 555-0101",
  dob:           "2008-05-15",
  bloodGroup:    "O+",
  address:       "123 Oak Street, Springfield, IL 62701",
  avatar:        "AJ",
  gender:        "Female",
  className:     "Grade 10 – Section A",
  classId:       "cls-uuid-10A",
  section:       "A",
  grade:         "10",
  rollNumber:    "10A-001",
  admissionYear: "2022",
  house:         "Blue House",
  parentName:    "Mr. Robert Johnson",
  parentPhone:   "+1 555-0101",
  parentEmail:   "robert.johnson@email.com",
  relation:      "Father",
  classTeacher:  "Dr. Smith",
};

/* ── Student Homework (assigned to Grade 10-A) ────────── */
export const mockStudentHomework = [
  {
    id:"shw-001", hwId:"hw-001",
    title:"Chapter 5 — Algebraic Expressions",
    subject:"Mathematics", teacher:"Dr. Smith",
    assignedDate:"2024-03-18", dueDate:"2024-03-25",
    description:"Solve all exercises from Chapter 5 (pages 112-118). Show full working.",
    status:"reviewed", submittedAt:"2024-03-20",
    marks:18, maxMarks:20, remarks:"Excellent work! All steps shown clearly.",
  },
  {
    id:"shw-002", hwId:"hw-002",
    title:"Lab Report — Cell Division",
    subject:"Biology", teacher:"Ms. Green",
    assignedDate:"2024-03-17", dueDate:"2024-03-22",
    description:"Write a detailed lab report on mitosis and meiosis observed in the experiment.",
    status:"submitted", submittedAt:"2024-03-21",
    marks:null, maxMarks:20, remarks:"",
  },
  {
    id:"shw-003", hwId:"hw-004",
    title:"Grammar Practice — Tenses",
    subject:"English", teacher:"Ms. Davis",
    assignedDate:"2024-03-16", dueDate:"2024-03-20",
    description:"Complete exercises 1-20 on pages 45-47 of the grammar workbook.",
    status:"reviewed", submittedAt:"2024-03-18",
    marks:17, maxMarks:20, remarks:"Good grammar usage. Watch out for past perfect.",
  },
  {
    id:"shw-004", hwId:"hw-005",
    title:"Chapter 9 — Laws of Motion",
    subject:"Physics", teacher:"Prof. Jones",
    assignedDate:"2024-03-20", dueDate:"2024-03-30",
    description:"Read Chapter 9 and answer the short-answer questions at the end.",
    status:"pending", submittedAt:null,
    marks:null, maxMarks:20, remarks:"",
  },
  {
    id:"shw-005", hwId:"hw-003",
    title:"Essay — The Industrial Revolution",
    subject:"History", teacher:"Mr. Wilson",
    assignedDate:"2024-03-19", dueDate:"2024-03-28",
    description:"Write a 1000-word essay on the causes and effects of the Industrial Revolution.",
    status:"pending", submittedAt:null,
    marks:null, maxMarks:20, remarks:"",
  },
];

/* ── Student Marks (per subject) ──────────────────────── */
export const mockStudentMarks = [
  { subject:"Mathematics", examName:"Mid-Term 2024",  marks:88,  maxMarks:100, grade:"A",  classAvg:77.2, date:"2024-03-10", rank:3  },
  { subject:"Biology",     examName:"Unit Test 2",    marks:46,  maxMarks:50,  grade:"A+", classAvg:41.3, date:"2024-03-05", rank:2  },
  { subject:"Physics",     examName:"Monthly Test 3", marks:42,  maxMarks:50,  grade:"B+", classAvg:35.9, date:"2024-03-12", rank:4  },
  { subject:"English",     examName:"Mid-Term 2024",  marks:91,  maxMarks:100, grade:"A+", classAvg:85.3, date:"2024-03-08", rank:1  },
  { subject:"Chemistry",   examName:"Unit Test 1",    marks:38,  maxMarks:50,  grade:"B+", classAvg:34.5, date:"2024-02-28", rank:5  },
  { subject:"History",     examName:"Monthly Test 2", marks:74,  maxMarks:100, grade:"B+", classAvg:74.1, date:"2024-02-20", rank:6  },
];

/* ── Student Monthly Attendance (March 2024) ──────────── */
export const mockStudentMonthlyAttendance = {
  year: 2024, month: 3,
  records: {
    "2024-03-01":"present", "2024-03-02":"present",
    "2024-03-04":"present", "2024-03-05":"present",
    "2024-03-06":"present", "2024-03-07":"present",
    "2024-03-08":"present", "2024-03-09":"absent",
    "2024-03-11":"present", "2024-03-12":"late",
    "2024-03-13":"present", "2024-03-14":"present",
    "2024-03-15":"present", "2024-03-16":"present",
    "2024-03-18":"present", "2024-03-19":"present",
    "2024-03-20":"present", "2024-03-21":"present",
    "2024-03-22":"present", "2024-03-23":"absent",
    "2024-03-25":"holiday", "2024-03-26":"present",
    "2024-03-27":"present", "2024-03-28":"present",
    "2024-03-29":"present", "2024-03-30":"present",
  },
};

/* ════════════════════════════════════════════════════════
   PARENT MODULE MOCK DATA
   Current parent: Mr. Robert Johnson | Parent of Alice Johnson
   ════════════════════════════════════════════════════════ */

/* ── Parent Profile ───────────────────────────────────── */
export const mockParentProfile = {
  id:          "p-001",
  name:        "Mr. Robert Johnson",
  email:       "robert.johnson@email.com",
  phone:       "+1 555-0101",
  avatar:      "RJ",
  relation:    "Father",
  childName:   "Alice Johnson",
  childId:     "s-001",
  childClass:  "Grade 10 – Section A",
  childRoll:   "10A-001",
  childAvatar: "AJ",
};

/* ── Child Alerts (dashboard banners) ─────────────────── */
export const mockChildAlerts = [
  { id:"ca-001", type:"warning", icon:"⚠️", title:"Attendance Below 90%",    text:"Alice's attendance is 91% this month. Minimum required is 75%.", severity:"info"    },
  { id:"ca-002", type:"overdue", icon:"📚", title:"2 Homework Assignments Pending", text:"Physics & History homework are due soon and not yet submitted.", severity:"warning" },
  { id:"ca-003", type:"event",   icon:"📅", title:"PTM on April 10",          text:"Parent-Teacher Meeting scheduled at 10 AM. Please confirm attendance.", severity:"info"  },
];

/* ── Parent–Teacher Conversations ────────────────────── */
export const mockParentConversations = [
  { id:"pc-001", teacherName:"Dr. Smith",   subject:"Mathematics", avatar:"DS", unread:1, lastMsg:"Alice is doing exceptionally well!",        time:"10:28 AM"   },
  { id:"pc-002", teacherName:"Ms. Green",   subject:"Biology",     avatar:"MG", unread:0, lastMsg:"No worries, she can submit by tomorrow.",    time:"Yesterday"  },
  { id:"pc-003", teacherName:"Prof. Jones", subject:"Physics",     avatar:"PJ", unread:0, lastMsg:"She can catch up from the class notes.",     time:"Mon"        },
  { id:"pc-004", teacherName:"Ms. Davis",   subject:"English",     avatar:"MD", unread:2, lastMsg:"Alice gave an excellent essay presentation.", time:"9:15 AM"    },
];

export const mockParentMessages = {
  "pc-001": [
    { id:"m1", from:"parent",  text:"Hello Dr. Smith, how is Alice performing in Mathematics this term?",                 time:"10:25 AM" },
    { id:"m2", from:"teacher", text:"Hi Mr. Johnson! Alice is doing exceptionally well. She scored 88 in the Mid-Term.", time:"10:27 AM" },
    { id:"m3", from:"teacher", text:"She participates actively and always submits on time. Keep it up!",                  time:"10:28 AM" },
  ],
  "pc-002": [
    { id:"m1", from:"teacher", text:"Hello Mr. Johnson, Alice missed submitting the Biology lab report. Please remind her.", time:"Yesterday 3:00 PM" },
    { id:"m2", from:"parent",  text:"I apologize, she was unwell. She will submit it today.",                              time:"Yesterday 5:30 PM" },
    { id:"m3", from:"teacher", text:"No worries, she can submit by tomorrow.",                                             time:"Yesterday 5:35 PM" },
  ],
  "pc-003": [
    { id:"m1", from:"parent",  text:"Good morning! Alice missed the Physics class last Tuesday due to illness.",  time:"Mon 2:00 PM" },
    { id:"m2", from:"teacher", text:"Understood, thank you. She can catch up from the class notes I uploaded.",   time:"Mon 3:00 PM" },
  ],
  "pc-004": [
    { id:"m1", from:"teacher", text:"Hello Mr. Johnson! Alice gave an excellent essay presentation today.",       time:"9:10 AM" },
    { id:"m2", from:"teacher", text:"She was confident and well-prepared. You should be very proud!",             time:"9:11 AM" },
    { id:"m3", from:"parent",  text:"Thank you so much, Ms. Davis! We will share the good news with her.",       time:"9:14 AM" },
    { id:"m4", from:"teacher", text:"Alice gave an excellent essay presentation.",                                time:"9:15 AM" },
  ],
};

/* ── Support Tickets ──────────────────────────────────── */
export const mockSupportTickets = [
  { id:"tkt-001", title:"Fee Payment Clarification",   category:"Finance",    status:"resolved",    priority:"medium", createdAt:"2024-03-10", updatedAt:"2024-03-12", description:"Need clarification on Term 2 fee payment due date and available payment methods.", response:"Term 2 fee of $450 is due by March 31, 2024. Payment can be made via bank transfer or online portal." },
  { id:"tkt-002", title:"Bus Route Change Request",    category:"Transport",  status:"in-progress", priority:"low",    createdAt:"2024-03-18", updatedAt:"2024-03-20", description:"Requesting to change Alice's bus pickup point from Oak Street to Elm Avenue.", response:"Your request has been forwarded to the transport coordinator. Expected resolution in 3-5 days." },
  { id:"tkt-003", title:"Medical Leave Regularization",category:"Attendance", status:"open",        priority:"high",   createdAt:"2024-03-22", updatedAt:"2024-03-22", description:"Alice was absent from March 9 to March 10 due to viral fever. Requesting attendance regularization with medical certificate.", response:"" },
];

/* ── Parent Notifications ─────────────────────────────── */
export const mockParentNotifications = [
  { id:"pn-001", type:"alert",    icon:"⚠️", title:"Attendance Alert",           text:"Alice's attendance this month is 91%. Please ensure regular attendance.",                 time:"Today 9:00 AM",    read:false },
  { id:"pn-002", type:"event",    icon:"📅", title:"PTM Scheduled",              text:"Parent-Teacher Meeting on April 10 from 10 AM – 1 PM. Room: Conference Hall A.",         time:"2 days ago",        read:false },
  { id:"pn-003", type:"marks",    icon:"📊", title:"Marks Published",            text:"Alice's Mid-Term Mathematics result is now available. Score: 88/100 (Grade A).",         time:"3 days ago",        read:false },
  { id:"pn-004", type:"fee",      icon:"💰", title:"Fee Payment Reminder",       text:"Term 2 school fee of $450 is due by March 31, 2024. Please pay via the school portal.", time:"5 days ago",        read:false },
  { id:"pn-005", type:"homework", icon:"📚", title:"Homework Overdue",           text:"Alice has not yet submitted the History essay due on March 28.",                          time:"2 days ago",        read:true  },
  { id:"pn-006", type:"event",    icon:"🎉", title:"Annual Day Celebration",     text:"Annual Day on April 5th. Parents are cordially invited. Program starts at 4:00 PM.",     time:"1 week ago",        read:true  },
  { id:"pn-007", type:"school",   icon:"📢", title:"School Holiday",            text:"School will remain closed on March 25 (National Holiday). Classes resume March 26.",     time:"1 week ago",        read:true  },
  { id:"pn-008", type:"marks",    icon:"📊", title:"Biology Marks Published",   text:"Alice's Unit Test 2 Biology score: 46/50 (A+). Excellent performance!",                 time:"6 days ago",        read:true  },
  { id:"pn-009", type:"school",   icon:"📢", title:"Library Books Return",      text:"All library books must be returned by March 31. Fine of $1/day after deadline.",         time:"4 days ago",        read:true  },
];

/* ── Student Notifications ────────────────────────────── */
export const mockStudentNotifications = [
  { id:"sn-001", type:"homework", icon:"⏰", title:"Homework Due Tomorrow",    text:"Physics Ch.9 — Laws of Motion is due on March 30.",             time:"2 hrs ago",  read:false },
  { id:"sn-002", type:"marks",    icon:"📊", title:"Marks Published",          text:"Your Mid-Term Mathematics marks are out. Score: 88/100 (A).",   time:"Yesterday",  read:false },
  { id:"sn-003", type:"homework", icon:"✅", title:"Homework Reviewed",         text:"Chapter 5 Algebra submission reviewed. Score: 18/20.",           time:"2 days ago", read:false },
  { id:"sn-004", type:"announce", icon:"📢", title:"Annual Day Reminder",       text:"Annual Day celebrations on April 5th. All students must attend.",time:"3 days ago", read:true  },
  { id:"sn-005", type:"homework", icon:"📚", title:"New Homework Assigned",     text:"History essay — The Industrial Revolution. Due March 28.",      time:"4 days ago", read:true  },
  { id:"sn-006", type:"announce", icon:"📢", title:"Library Books Due",         text:"Please return all library books before March 31.",              time:"5 days ago", read:true  },
  { id:"sn-007", type:"marks",    icon:"📊", title:"Biology Marks Published",   text:"Unit Test 2 Biology marks are out. Score: 46/50 (A+).",         time:"6 days ago", read:true  },
  { id:"sn-008", type:"announce", icon:"📢", title:"Parent-Teacher Meeting",    text:"PTM scheduled for April 10th from 10 AM to 1 PM.",              time:"1 week ago",  read:true  },
];

/* ══════════════════════════════════════════════════════════
   COORDINATOR MODULE MOCK DATA
   Current coordinator: Ms. Patricia Lane | Academic Coordinator
   ══════════════════════════════════════════════════════════ */

/* ── Coordinator Profile ─────────────────────────────────── */
export const mockCoordinatorProfile = {
  id: "coord-001", name: "Ms. Patricia Lane", email: "p.lane@school.edu",
  phone: "+1 555-0200", avatar: "PL", role: "Academic Coordinator",
  department: "Administration", joinYear: "2019",
};

/* ── School-wide KPI Stats ──────────────────────────────── */
export const mockSchoolStats = {
  totalStudents: 342, totalTeachers: 7, totalClasses: 4,
  schoolAttendance: 88.5, avgPerformance: 78.4,
  hwCompletionRate: 76, activeHomework: 5,
  pendingApprovals: 6, teacherCompliance: 82,
};

/* ── Class-wise Attendance (this week) ─────────────────── */
export const mockClassAttendance = [
  { classId:"cls-uuid-9A",  className:"Grade 9 – A",  teacher:"Ms. Davis",   totalStudents:14, days:{ Mon:93, Tue:91, Wed:88, Thu:94, Fri:90 }, markedAll:true  },
  { classId:"cls-uuid-10A", className:"Grade 10 – A", teacher:"Dr. Smith",   totalStudents:10, days:{ Mon:90, Tue:88, Wed:92, Thu:87, Fri:85 }, markedAll:true  },
  { classId:"cls-uuid-10B", className:"Grade 10 – B", teacher:"Mr. Wilson",  totalStudents:12, days:{ Mon:83, Tue:86, Wed:79, Thu:84, Fri:81 }, markedAll:false },
  { classId:"cls-uuid-11A", className:"Grade 11 – A", teacher:"Prof. Jones", totalStudents:11, days:{ Mon:91, Tue:89, Wed:93, Thu:90, Fri:88 }, markedAll:true  },
];

/* ── Teacher Compliance (attendance marking) ────────────── */
export const mockTeacherCompliance = [
  { teacherId:"t-001", name:"Dr. Smith",   subject:"Mathematics", daysMarked:5, totalDays:5, lastMarked:"Today 08:45 AM",    status:"compliant"   },
  { teacherId:"t-002", name:"Prof. Jones", subject:"Physics",     daysMarked:4, totalDays:5, lastMarked:"Yesterday 09:10 AM", status:"compliant"   },
  { teacherId:"t-003", name:"Ms. Davis",   subject:"English",     daysMarked:5, totalDays:5, lastMarked:"Today 08:50 AM",    status:"compliant"   },
  { teacherId:"t-004", name:"Mr. Wilson",  subject:"History",     daysMarked:3, totalDays:5, lastMarked:"Wed 09:30 AM",      status:"warning"     },
  { teacherId:"t-005", name:"Dr. Lee",     subject:"Chemistry",   daysMarked:5, totalDays:5, lastMarked:"Today 09:00 AM",    status:"compliant"   },
  { teacherId:"t-006", name:"Ms. Green",   subject:"Biology",     daysMarked:4, totalDays:5, lastMarked:"Yesterday 08:55 AM",status:"compliant"   },
  { teacherId:"t-007", name:"Ms. Rose",    subject:"Art",         daysMarked:2, totalDays:5, lastMarked:"Tue 10:15 AM",      status:"non-compliant"},
];

/* ── Teacher Activity ───────────────────────────────────── */
export const mockTeacherActivity = [
  { teacherId:"t-001", name:"Dr. Smith",   subject:"Mathematics", avatar:"DS", hwAssigned:4, hwPending:1, attMarkRate:100, marksSubmitted:2, totalExams:2, lastActive:"Today",     activityScore:96, rating:4.8 },
  { teacherId:"t-002", name:"Prof. Jones", subject:"Physics",     avatar:"PJ", hwAssigned:2, hwPending:1, attMarkRate:80,  marksSubmitted:1, totalExams:2, lastActive:"Yesterday", activityScore:78, rating:4.2 },
  { teacherId:"t-003", name:"Ms. Davis",   subject:"English",     avatar:"MD", hwAssigned:3, hwPending:0, attMarkRate:100, marksSubmitted:2, totalExams:2, lastActive:"Today",     activityScore:98, rating:4.9 },
  { teacherId:"t-004", name:"Mr. Wilson",  subject:"History",     avatar:"MW", hwAssigned:1, hwPending:1, attMarkRate:60,  marksSubmitted:0, totalExams:1, lastActive:"3 days ago",activityScore:52, rating:3.4 },
  { teacherId:"t-005", name:"Dr. Lee",     subject:"Chemistry",   avatar:"DL", hwAssigned:2, hwPending:0, attMarkRate:100, marksSubmitted:1, totalExams:1, lastActive:"Today",     activityScore:94, rating:4.7 },
  { teacherId:"t-006", name:"Ms. Green",   subject:"Biology",     avatar:"MG", hwAssigned:3, hwPending:1, attMarkRate:80,  marksSubmitted:2, totalExams:2, lastActive:"Yesterday", activityScore:84, rating:4.4 },
  { teacherId:"t-007", name:"Ms. Rose",    subject:"Art",         avatar:"MR", hwAssigned:1, hwPending:0, attMarkRate:40,  marksSubmitted:0, totalExams:0, lastActive:"5 days ago",activityScore:38, rating:2.9 },
];

/* ── Homework Monitoring ────────────────────────────────── */
export const mockHwMonitoring = [
  { id:"hwm-001", title:"Chapter 5 — Algebraic Expressions", subject:"Mathematics", teacher:"Dr. Smith",   className:"Grade 10-A", dueDate:"2024-03-25", totalStudents:10, submitted:7,  pending:3, status:"active",   approvalStatus:"approved" },
  { id:"hwm-002", title:"Lab Report — Cell Division",         subject:"Biology",     teacher:"Ms. Green",  className:"Grade 10-A", dueDate:"2024-03-22", totalStudents:10, submitted:4,  pending:6, status:"overdue",  approvalStatus:"approved" },
  { id:"hwm-003", title:"Essay — The Industrial Revolution",  subject:"History",     teacher:"Mr. Wilson", className:"Grade 10-B", dueDate:"2024-03-28", totalStudents:12, submitted:0,  pending:12,status:"draft",    approvalStatus:"pending"  },
  { id:"hwm-004", title:"Grammar Practice — Tenses",          subject:"English",     teacher:"Ms. Davis",  className:"Grade 9-A",  dueDate:"2024-03-20", totalStudents:14, submitted:12, pending:2, status:"closed",   approvalStatus:"approved" },
  { id:"hwm-005", title:"Chapter 9 — Laws of Motion",         subject:"Physics",     teacher:"Prof. Jones",className:"Grade 10-A", dueDate:"2024-03-30", totalStudents:10, submitted:0,  pending:10,status:"active",   approvalStatus:"pending"  },
];

/* ── Approval Queue ─────────────────────────────────────── */
export const mockApprovalQueue = [
  { id:"appr-001", type:"homework", title:"Essay — The Industrial Revolution",  teacher:"Mr. Wilson",  subject:"History",     className:"Grade 10-B", submittedAt:"2024-03-19", priority:"high",   status:"pending",  description:"History essay assignment for Grade 10-B. 1000-word requirement. Needs coordinator approval before publishing to students." },
  { id:"appr-002", type:"homework", title:"Chapter 9 — Laws of Motion",          teacher:"Prof. Jones", subject:"Physics",     className:"Grade 10-A", submittedAt:"2024-03-20", priority:"medium", status:"pending",  description:"Physics reading + short-answer questions. Due 30th March. Teacher requests early approval." },
  { id:"appr-003", type:"report",   title:"Mid-Term Marks — Mathematics",         teacher:"Dr. Smith",   subject:"Mathematics", className:"Grade 10-A", submittedAt:"2024-03-21", priority:"high",   status:"pending",  description:"Mid-Term 2024 marks for 10 students. All scores entered. Awaiting coordinator validation before publishing." },
  { id:"appr-004", type:"report",   title:"Unit Test 2 — Physics Marks",          teacher:"Prof. Jones", subject:"Physics",     className:"Grade 10-A", submittedAt:"2024-03-22", priority:"medium", status:"pending",  description:"Unit Test 2 Physics scores. 10 students. Some scores may need review." },
  { id:"appr-005", type:"homework", title:"Art Portfolio — Spring Collection",     teacher:"Ms. Rose",    subject:"Art",         className:"Grade 11-A", submittedAt:"2024-03-15", priority:"low",    status:"pending",  description:"Art portfolio submission for Grade 11-A students. Digital format. Approval needed." },
  { id:"appr-006", type:"report",   title:"Monthly Attendance Report — March",     teacher:"Ms. Davis",   subject:"English",     className:"Grade 9-A",  submittedAt:"2024-03-23", priority:"high",   status:"pending",  description:"Monthly attendance report compiled by Ms. Davis for Grade 9-A. Ready for coordinator sign-off." },
];

/* ── School Performance by Class ────────────────────────── */
export const mockClassPerformance = [
  { className:"Grade 9 – A",  avgScore:83.2, attendance:91.2, hwCompletion:87, topSubject:"English",     rank:1 },
  { className:"Grade 10 – A", avgScore:77.4, attendance:88.4, hwCompletion:74, topSubject:"Mathematics", rank:2 },
  { className:"Grade 10 – B", avgScore:71.8, attendance:82.6, hwCompletion:65, topSubject:"Biology",     rank:3 },
  { className:"Grade 11 – A", avgScore:80.1, attendance:90.2, hwCompletion:80, topSubject:"Physics",     rank:4 },
];

/* ── Monthly Attendance Trend ───────────────────────────── */
export const mockAttendanceTrend = [
  { month:"Oct", pct:91.2 }, { month:"Nov", pct:89.4 }, { month:"Dec", pct:85.7 },
  { month:"Jan", pct:88.1 }, { month:"Feb", pct:90.3 }, { month:"Mar", pct:88.5 },
];

