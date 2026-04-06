import { useState } from "react";
import { mockTeacherActivity } from "../../../services/mock/mockData";

const AVATAR_COLORS = ["#0B79E1","#8B5CF6","#10B981","#EF4444","#C98100","#0EA5E9","#EC4899"];

const Stars = ({ rating }) => {
  const full  = Math.floor(rating);
  const half  = rating - full >= 0.5;
  return (
    <div className="crd-stars">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="crd-star" style={{ color: i < full ? "#FBBF24" : i === full && half ? "#FBBF24" : "#D1D5DB" }}>
          {i < full ? "★" : i === full && half ? "⭑" : "☆"}
        </span>
      ))}
      <span style={{ fontSize: 12, color: "var(--text-muted)", marginLeft: 4 }}>{rating}</span>
    </div>
  );
};

const scoreColor = (s) => s >= 85 ? "#16A34A" : s >= 60 ? "#D97706" : "#DC2626";

const TeacherManagement = () => {
  const [sortBy,  setSortBy]  = useState("activityScore");
  const [search,  setSearch]  = useState("");
  const [tab,     setTab]     = useState("activity");

  const sorted = [...mockTeacherActivity]
    .filter((t) => t.name.toLowerCase().includes(search.toLowerCase()) || t.subject.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "activityScore") return b.activityScore - a.activityScore;
      if (sortBy === "rating")        return b.rating - a.rating;
      if (sortBy === "hwAssigned")    return b.hwAssigned - a.hwAssigned;
      if (sortBy === "attMarkRate")   return b.attMarkRate - a.attMarkRate;
      return 0;
    });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Teacher Management</h1>
          <p className="page-subtitle">Monitor teacher activity, compliance, performance and ratings.</p>
        </div>
      </div>

      {/* Summary row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        {[
          { label:"Total Teachers",    val:mockTeacherActivity.length,                                                                    icon:"👩‍🏫", color:"#0B79E1", bg:"#EBF4FD" },
          { label:"Avg Activity Score",val:`${Math.round(mockTeacherActivity.reduce((s,t)=>s+t.activityScore,0)/mockTeacherActivity.length)}%`, icon:"⚡", color:"#16A34A", bg:"#F0FDF4" },
          { label:"Avg Rating",        val:(mockTeacherActivity.reduce((s,t)=>s+t.rating,0)/mockTeacherActivity.length).toFixed(1),       icon:"⭐", color:"#C98100", bg:"#FFF7ED" },
          { label:"Low Activity (<60)",val:mockTeacherActivity.filter((t)=>t.activityScore<60).length,                                    icon:"⚠️", color:"#DC2626", bg:"#FEF2F2" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:44, height:44, borderRadius:10, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize:22, fontWeight:700, color:s.color, lineHeight:1 }}>{s.val}</div>
              <div style={{ fontSize:11, color:"var(--text-muted)", fontWeight:600, marginTop:4 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs + toolbar */}
      <div className="par-comm-tabs">
        {[{ key:"activity", label:"⚡ Activity" }, { key:"performance", label:"⭐ Performance" }].map((t) => (
          <button key={t.key} className={`par-comm-tab${tab===t.key?" active":""}`} onClick={() => setTab(t.key)}>{t.label}</button>
        ))}
      </div>

      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
        <input className="form-control" style={{ maxWidth:260 }} placeholder="Search teacher or subject…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="form-control" style={{ maxWidth:220 }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="activityScore">Sort: Activity Score</option>
          <option value="rating">Sort: Rating</option>
          <option value="hwAssigned">Sort: HW Assigned</option>
          <option value="attMarkRate">Sort: Attendance Rate</option>
        </select>
      </div>

      {/* Activity cards */}
      {tab === "activity" && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {sorted.map((t, i) => {
            const sc = scoreColor(t.activityScore);
            return (
              <div key={t.teacherId} className="crd-teacher-card">
                <div className="avatar avatar-lg" style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}>{t.avatar}</div>
                <div className="crd-teacher-info">
                  <div className="crd-teacher-name">{t.name}</div>
                  <div className="crd-teacher-sub">{t.subject} · Last active: {t.lastActive}</div>
                  <div className="crd-teacher-metrics">
                    {[
                      { label:"HW Assigned",  val:t.hwAssigned                              },
                      { label:"HW Pending",   val:t.hwPending,  warn:t.hwPending>0          },
                      { label:"Att. Rate",    val:`${t.attMarkRate}%`, warn:t.attMarkRate<80 },
                      { label:"Marks Filed",  val:`${t.marksSubmitted}/${t.totalExams}`     },
                    ].map((m) => (
                      <div key={m.label} className="crd-metric">
                        <div className="crd-metric-val" style={{ color: m.warn ? "var(--danger)" : "var(--text)" }}>{m.val}</div>
                        <div className="crd-metric-label">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="crd-activity-score">
                  <div className="crd-score-circle" style={{ background: sc }}>{t.activityScore}%</div>
                  <div className="crd-score-label">Activity</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Performance table */}
      {tab === "performance" && (
        <div className="card" style={{ overflow:"hidden" }}>
          <table className="data-table">
            <thead>
              <tr><th>Teacher</th><th>Subject</th><th>Rating</th><th>Activity Score</th><th>HW Completion</th><th>Att. Rate</th><th>Status</th></tr>
            </thead>
            <tbody>
              {sorted.map((t, i) => {
                const hwRate = t.hwAssigned > 0 ? Math.round(((t.hwAssigned - t.hwPending) / t.hwAssigned) * 100) : 100;
                const sc = scoreColor(t.activityScore);
                const statusLabel = t.activityScore >= 85 ? "Excellent" : t.activityScore >= 60 ? "Good" : "Needs Improvement";
                const statusColor = t.activityScore >= 85 ? "badge-green" : t.activityScore >= 60 ? "badge-orange" : "badge-red";
                return (
                  <tr key={t.teacherId}>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <div className="avatar avatar-sm" style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}>{t.avatar}</div>
                        <span style={{ fontWeight:600 }}>{t.name}</span>
                      </div>
                    </td>
                    <td style={{ color:"var(--text-muted)" }}>{t.subject}</td>
                    <td><Stars rating={t.rating} /></td>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div style={{ flex:1, height:8, background:"var(--border)", borderRadius:4, overflow:"hidden" }}>
                          <div style={{ width:`${t.activityScore}%`, height:"100%", background:sc, borderRadius:4 }} />
                        </div>
                        <span style={{ fontWeight:700, fontSize:12, color:sc, minWidth:36 }}>{t.activityScore}%</span>
                      </div>
                    </td>
                    <td><span style={{ fontWeight:700, color: hwRate >= 75 ? "var(--success)" : "var(--danger)" }}>{hwRate}%</span></td>
                    <td><span style={{ fontWeight:700, color: t.attMarkRate >= 80 ? "var(--success)" : "var(--danger)" }}>{t.attMarkRate}%</span></td>
                    <td><span className={`badge ${statusColor}`}>{statusLabel}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TeacherManagement;

