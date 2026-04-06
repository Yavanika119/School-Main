import { useState } from "react";
import { mockHwMonitoring } from "../../../services/mock/mockData";

const STATUS_TABS = [
  { key:"all",     label:"All"        },
  { key:"active",  label:"🟢 Active"  },
  { key:"overdue", label:"🔴 Overdue" },
  { key:"closed",  label:"✅ Closed"  },
  { key:"draft",   label:"📝 Draft"   },
];

const SUBJECT_COLORS = {
  Mathematics:"#0B79E1", Physics:"#8B5CF6", English:"#10B981",
  Biology:"#22C55E", Chemistry:"#0EA5E9", History:"#EF4444", Art:"#C98100",
};

const ApprovalBadge = ({ s }) => {
  const map = { approved:{ bg:"#F0FDF4", color:"#16A34A", label:"Approved" }, pending:{ bg:"#FFFBEB", color:"#D97706", label:"Pending" } };
  const m = map[s] || { bg:"var(--bg)", color:"var(--text-muted)", label:s };
  return <span style={{ padding:"2px 8px", borderRadius:10, fontSize:11, fontWeight:700, background:m.bg, color:m.color }}>{m.label}</span>;
};

const HomeworkMonitoring = () => {
  const [tab, setTab]       = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("dueDate");

  const totals = {
    assigned: mockHwMonitoring.reduce((s, h) => s + h.totalStudents, 0),
    submitted: mockHwMonitoring.reduce((s, h) => s + h.submitted, 0),
    pending:  mockHwMonitoring.reduce((s, h) => s + h.pending, 0),
    overdue:  mockHwMonitoring.filter((h) => h.status === "overdue").length,
  };
  const overallRate = Math.round((totals.submitted / totals.assigned) * 100);

  const filtered = mockHwMonitoring
    .filter((h) => tab === "all" || h.status === tab)
    .filter((h) =>
      h.title.toLowerCase().includes(search.toLowerCase()) ||
      h.subject.toLowerCase().includes(search.toLowerCase()) ||
      h.teacher.toLowerCase().includes(search.toLowerCase()) ||
      h.className.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "dueDate")    return a.dueDate.localeCompare(b.dueDate);
      if (sortBy === "submission") return (b.submitted / b.totalStudents) - (a.submitted / a.totalStudents);
      if (sortBy === "pending")    return b.pending - a.pending;
      return 0;
    });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Homework Monitoring</h1>
          <p className="page-subtitle">Track assigned vs submitted homework across all classes.</p>
        </div>
      </div>

      {/* Summary stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        {[
          { label:"Total Assigned",   val:totals.assigned,  icon:"📚", color:"#0B79E1", bg:"#EBF4FD" },
          { label:"Total Submitted",  val:totals.submitted, icon:"📤", color:"#16A34A", bg:"#F0FDF4" },
          { label:"Total Pending",    val:totals.pending,   icon:"⏳", color:"#D97706", bg:"#FFFBEB" },
          { label:"Completion Rate",  val:`${overallRate}%`,icon:"📊", color:"#8B5CF6", bg:"#F5F3FF" },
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

      {/* Overdue alert */}
      {totals.overdue > 0 && (
        <div style={{ display:"flex", gap:12, alignItems:"center", padding:"12px 16px", marginBottom:16, background:"var(--danger-light)", border:"1px solid #FECACA", borderRadius:"var(--radius)" }}>
          <span style={{ fontSize:18 }}>🔴</span>
          <div style={{ fontWeight:700, fontSize:13, color:"var(--danger)" }}>
            {totals.overdue} homework assignment{totals.overdue>1?"s are":" is"} overdue — immediate follow-up required.
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap", alignItems:"center" }}>
        <div className="par-notif-tabs" style={{ marginBottom:0 }}>
          {STATUS_TABS.map((t) => {
            const cnt = t.key==="all" ? mockHwMonitoring.length : mockHwMonitoring.filter((h)=>h.status===t.key).length;
            return (
              <button key={t.key} className={`par-notif-tab${tab===t.key?" active":""}`} onClick={() => setTab(t.key)}>
                {t.label} <span style={{ marginLeft:4, fontSize:11, fontWeight:700, background:tab===t.key?"rgba(255,255,255,.3)":"var(--border-light)", borderRadius:10, padding:"1px 5px" }}>{cnt}</span>
              </button>
            );
          })}
        </div>
        <input className="form-control" style={{ maxWidth:220 }} placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="form-control" style={{ maxWidth:160 }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="dueDate">Sort: Due Date</option>
          <option value="submission">Sort: Submission Rate</option>
          <option value="pending">Sort: Most Pending</option>
        </select>
      </div>

      {/* Homework list */}
      <div className="card" style={{ overflow:"hidden" }}>
        {filtered.length === 0 ? (
          <div style={{ padding:40, textAlign:"center", color:"var(--text-muted)", fontSize:13 }}>No homework found.</div>
        ) : (
          filtered.map((h) => {
            const rate = Math.round((h.submitted / h.totalStudents) * 100);
            const subColor = SUBJECT_COLORS[h.subject] || "var(--secondary)";
            return (
              <div key={h.id} className="crd-hw-monitor-row" style={{ padding:"16px 20px" }}>
                {/* Subject dot */}
                <div style={{ width:10, height:10, borderRadius:2, background:subColor, flexShrink:0, marginTop:3 }} />

                {/* Details */}
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:6 }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, fontSize:13, color:"var(--text)", marginBottom:2 }}>{h.title}</div>
                      <div style={{ fontSize:12, color:"var(--text-muted)" }}>
                        <span style={{ color:subColor, fontWeight:600 }}>{h.subject}</span> · {h.teacher} · {h.className} · Due: {h.dueDate}
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                      <span className={`crd-hw-status ${h.status}`}>{h.status}</span>
                      <ApprovalBadge s={h.approvalStatus} />
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <span style={{ fontSize:11, color:"var(--text-muted)", minWidth:100 }}>
                      {h.submitted}/{h.totalStudents} submitted
                    </span>
                    <div className="crd-sub-rate-bar">
                      <div className="crd-sub-rate-fill" style={{
                        width:`${rate}%`,
                        background: rate>=75?"var(--success)":rate>=40?"var(--warning)":"var(--danger)"
                      }} />
                    </div>
                    <span style={{ fontSize:12, fontWeight:700, minWidth:36, textAlign:"right",
                      color: rate>=75?"var(--success)":rate>=40?"var(--warning)":"var(--danger)"
                    }}>{rate}%</span>
                  </div>
                </div>

                {/* Pending count */}
                <div style={{ textAlign:"center", flexShrink:0, minWidth:64 }}>
                  <div style={{ fontSize:20, fontWeight:700, color: h.pending>0?"var(--danger)":"var(--success)" }}>{h.pending}</div>
                  <div style={{ fontSize:10, color:"var(--text-muted)", fontWeight:600 }}>PENDING</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default HomeworkMonitoring;

