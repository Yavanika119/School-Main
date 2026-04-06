import { useNavigate } from "react-router-dom";
import {
  mockSchoolStats, mockClassAttendance, mockClassPerformance,
  mockApprovalQueue, mockTeacherActivity,
} from "../../../services/mock/mockData";

const KPI_CARDS = [
  { label:"Total Students",    val:mockSchoolStats.totalStudents,   icon:"🎓", color:"#0B79E1", bg:"#EBF4FD", accent:"#0B79E1", delta:"▲ 12 this month", dir:"up" },
  { label:"Total Teachers",    val:mockSchoolStats.totalTeachers,   icon:"👩‍🏫", color:"#0E9F6E", bg:"#ECFDF5", accent:"#0E9F6E", delta:"All active",      dir:"up" },
  { label:"School Attendance", val:`${mockSchoolStats.schoolAttendance}%`, icon:"📅", color:"#8B5CF6", bg:"#F5F3FF", accent:"#8B5CF6", delta:"▼ 1.5% vs last week", dir:"down" },
  { label:"Avg Performance",   val:`${mockSchoolStats.avgPerformance}%`,   icon:"📊", color:"#C98100", bg:"#FFF7ED", accent:"#C98100", delta:"▲ 2.1% vs last term", dir:"up"  },
  { label:"HW Completion",     val:`${mockSchoolStats.hwCompletionRate}%`, icon:"📚", color:"#EF4444", bg:"#FFF1F2", accent:"#EF4444", delta:"3 overdue",    dir:"down" },
  { label:"Active HW",         val:mockSchoolStats.activeHomework,  icon:"✏️", color:"#5E78A2", bg:"#EEF2F8", accent:"#5E78A2", delta:"Across 4 classes", dir:"up" },
  { label:"Pending Approvals", val:mockSchoolStats.pendingApprovals,icon:"⏳", color:"#D97706", bg:"#FFFBEB", accent:"#D97706", delta:"Needs review",   dir:"down" },
  { label:"Teacher Compliance",val:`${mockSchoolStats.teacherCompliance}%`,icon:"✅", color:"#16A34A", bg:"#F0FDF4", accent:"#16A34A", delta:"2 non-compliant", dir:"down" },
];

const subjectAvg = { Mathematics:77.2, Biology:82.6, Physics:71.8, English:87.0, Chemistry:68.9, History:74.1 };

const CoordinatorDashboard = () => {
  const navigate = useNavigate();
  const pending = mockApprovalQueue.filter((a) => a.status === "pending");

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">School Dashboard</h1>
          <p className="page-subtitle">Academic Year 2023-24 · Real-time overview of EduManage Academy.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outlined" onClick={() => navigate("/coordinator/reports")}>📊 Full Reports</button>
          <button className="btn btn-primary"  onClick={() => navigate("/coordinator/approvals")}>
            ⏳ Approvals ({mockSchoolStats.pendingApprovals})
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="crd-kpi-grid" style={{ gridTemplateColumns:"repeat(4,1fr)" }}>
        {KPI_CARDS.slice(0,4).map((k) => (
          <div key={k.label} className="crd-kpi-card">
            <div className="crd-kpi-icon" style={{ background: k.bg }}>{k.icon}</div>
            <div style={{ flex:1 }}>
              <div className="crd-kpi-val" style={{ color: k.color }}>{k.val}</div>
              <div className="crd-kpi-label">{k.label}</div>
              <div className={`crd-kpi-delta ${k.dir}`}>{k.delta}</div>
            </div>
            <div className="crd-kpi-accent" style={{ background: k.accent }} />
          </div>
        ))}
      </div>
      <div className="crd-kpi-grid" style={{ gridTemplateColumns:"repeat(4,1fr)", marginBottom:24 }}>
        {KPI_CARDS.slice(4).map((k) => (
          <div key={k.label} className="crd-kpi-card">
            <div className="crd-kpi-icon" style={{ background: k.bg }}>{k.icon}</div>
            <div style={{ flex:1 }}>
              <div className="crd-kpi-val" style={{ color: k.color }}>{k.val}</div>
              <div className="crd-kpi-label">{k.label}</div>
              <div className={`crd-kpi-delta ${k.dir}`}>{k.delta}</div>
            </div>
            <div className="crd-kpi-accent" style={{ background: k.accent }} />
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="crd-dash-body">
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
          {/* Class Attendance bars */}
          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <div style={{ fontWeight:700, fontSize:14 }}>📅 Class Attendance — This Week</div>
              <button className="btn btn-outlined btn-sm" onClick={() => navigate("/coordinator/attendance")}>View Details</button>
            </div>
            <div className="crd-bar-chart">
              {mockClassAttendance.map((c) => {
                const avg = Math.round(Object.values(c.days).reduce((s,v)=>s+v,0)/5);
                const color = avg>=90?"#16A34A":avg>=80?"#D97706":"#DC2626";
                return (
                  <div key={c.classId} className="crd-bar-row">
                    <div className="crd-bar-label">{c.className}</div>
                    <div className="crd-bar-track">
                      <div className="crd-bar-fill" style={{ width:`${avg}%`, background:color }} />
                    </div>
                    <div className="crd-bar-val" style={{ color }}>{avg}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subject performance */}
          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:20 }}>📊 Subject Performance — School Average</div>
            <div className="crd-bar-chart">
              {Object.entries(subjectAvg).map(([sub, avg]) => {
                const color = avg>=80?"#0B79E1":avg>=70?"#8B5CF6":"#D97706";
                return (
                  <div key={sub} className="crd-bar-row">
                    <div className="crd-bar-label">{sub}</div>
                    <div className="crd-bar-track">
                      <div className="crd-bar-fill" style={{ width:`${avg}%`, background:color }} />
                    </div>
                    <div className="crd-bar-val" style={{ color }}>{avg}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Class comparison table */}
          <div className="card" style={{ overflow:"hidden" }}>
            <div style={{ padding:"14px 20px", borderBottom:"1px solid var(--border)", fontWeight:700, fontSize:14 }}>🏆 Class Comparison</div>
            <table className="data-table">
              <thead>
                <tr><th>Class</th><th>Avg Score</th><th>Attendance</th><th>HW Completion</th><th>Top Subject</th><th>Rank</th></tr>
              </thead>
              <tbody>
                {mockClassPerformance.map((c) => (
                  <tr key={c.className}>
                    <td style={{ fontWeight:600 }}>{c.className}</td>
                    <td><span style={{ fontWeight:700, color: c.avgScore>=80?"var(--success)":c.avgScore>=70?"var(--warning)":"var(--danger)" }}>{c.avgScore}%</span></td>
                    <td><span style={{ fontWeight:700, color: c.attendance>=88?"var(--success)":"var(--warning)" }}>{c.attendance}%</span></td>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div style={{ flex:1, height:6, background:"var(--border)", borderRadius:3, overflow:"hidden" }}>
                          <div style={{ width:`${c.hwCompletion}%`, height:"100%", background:"var(--primary)", borderRadius:3 }} />
                        </div>
                        <span style={{ fontSize:12, fontWeight:600 }}>{c.hwCompletion}%</span>
                      </div>
                    </td>
                    <td style={{ color:"var(--primary)", fontWeight:600 }}>{c.topSubject}</td>
                    <td><span style={{ fontSize:16 }}>{"🥇🥈🥉🏅"[c.rank-1]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column */}
        <div>
          {/* Pending approvals */}
          <div className="side-card" style={{ marginBottom:16 }}>
            <div className="side-card-header">
              <span className="side-card-title">⏳ Pending Approvals</span>
              <button className="btn btn-outlined btn-sm" onClick={() => navigate("/coordinator/approvals")}>View all</button>
            </div>
            {pending.slice(0,4).map((a) => (
              <div key={a.id} className="activity-item">
                <span className="activity-icon">{a.type==="homework"?"📚":"📋"}</span>
                <div style={{ flex:1 }}>
                  <div className="activity-text" style={{ fontWeight:600 }}>{a.title}</div>
                  <div style={{ fontSize:11, color:"var(--text-muted)" }}>{a.teacher} · {a.className}</div>
                </div>
                <span className={`crd-priority-badge ${a.priority}`}>{a.priority}</span>
              </div>
            ))}
          </div>

          {/* Teacher activity feed */}
          <div className="side-card">
            <div className="side-card-header">
              <span className="side-card-title">👩‍🏫 Teacher Activity</span>
              <button className="btn btn-outlined btn-sm" onClick={() => navigate("/coordinator/teachers")}>View all</button>
            </div>
            {mockTeacherActivity.slice(0,5).map((t) => {
              const scoreColor = t.activityScore>=85?"var(--success)":t.activityScore>=60?"var(--warning)":"var(--danger)";
              return (
                <div key={t.teacherId} className="activity-item">
                  <div className="avatar avatar-sm" style={{ background:scoreColor, flexShrink:0 }}>{t.avatar}</div>
                  <div style={{ flex:1 }}>
                    <div className="activity-text" style={{ fontWeight:600 }}>{t.name}</div>
                    <div style={{ fontSize:11, color:"var(--text-muted)" }}>Last active: {t.lastActive}</div>
                  </div>
                  <span style={{ fontSize:13, fontWeight:700, color:scoreColor }}>{t.activityScore}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoordinatorDashboard;

