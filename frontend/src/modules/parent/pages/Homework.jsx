import { useState } from "react";
import { mockStudentHomework, mockParentProfile } from "../../../services/mock/mockData";

/* Close icon */
const CloseIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const STATUS_TABS = [
  { key: "all",       label: "All"       },
  { key: "pending",   label: "⏳ Pending"  },
  { key: "submitted", label: "📤 Submitted"},
  { key: "reviewed",  label: "✅ Reviewed" },
];

const STATUS_BADGE = {
  pending:   { cls: "badge-orange", label: "Pending"   },
  submitted: { cls: "badge-blue",   label: "Submitted" },
  reviewed:  { cls: "badge-green",  label: "Reviewed"  },
};

const SUBJECT_COLORS = {
  Mathematics: "#0B79E1", Physics: "#8B5CF6", English: "#10B981",
  Biology: "#22C55E", Chemistry: "#0EA5E9", History: "#EF4444", Art: "#C98100",
};

const daysUntil = (dateStr) => {
  const d = new Date(dateStr) - new Date();
  return Math.ceil(d / 86400000);
};

const DueTag = ({ dueDate, status }) => {
  if (status !== "pending") return null;
  const diff = daysUntil(dueDate);
  if (diff < 0)  return <span className="par-hw-due overdue"  style={{ fontSize:11, padding:"2px 8px", borderRadius:10, fontWeight:700, background:"#FEF2F2", color:"#DC2626" }}>Overdue</span>;
  if (diff === 0) return <span className="par-hw-due today"   style={{ fontSize:11, padding:"2px 8px", borderRadius:10, fontWeight:700, background:"#FFFBEB", color:"#D97706" }}>Due Today</span>;
  return <span className="par-hw-due upcoming" style={{ fontSize:11, padding:"2px 8px", borderRadius:10, fontWeight:700, background:"#EBF4FD", color:"#0B79E1" }}>Due in {diff}d</span>;
};

const ParentHomework = () => {
  const [tab,      setTab]      = useState("all");
  const [detailHw, setDetailHw] = useState(null);   // homework being viewed in modal
  const child = mockParentProfile.childName;

  const list = tab === "all" ? mockStudentHomework : mockStudentHomework.filter((h) => h.status === tab);

  const counts = {
    all: mockStudentHomework.length,
    pending:   mockStudentHomework.filter((h) => h.status === "pending").length,
    submitted: mockStudentHomework.filter((h) => h.status === "submitted").length,
    reviewed:  mockStudentHomework.filter((h) => h.status === "reviewed").length,
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Homework Tracker</h1>
          <p className="page-subtitle">Track {child}'s homework assignments and submission status.</p>
        </div>
        {/* Summary mini-cards */}
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { label: "Pending",   val: counts.pending,   color: "var(--warning)", bg: "var(--warning-light)" },
            { label: "Submitted", val: counts.submitted, color: "var(--primary)", bg: "var(--primary-light)" },
            { label: "Reviewed",  val: counts.reviewed,  color: "var(--success)", bg: "var(--success-light)" },
          ].map((s) => (
            <div key={s.label} style={{ padding: "8px 16px", borderRadius: 8, background: s.bg, textAlign: "center", minWidth: 70 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="par-notif-tabs">
        {STATUS_TABS.map((t) => (
          <button
            key={t.key}
            className={`par-notif-tab${tab === t.key ? " active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            <span style={{ marginLeft: 6, fontSize: 11, fontWeight: 700,
              background: tab === t.key ? "rgba(255,255,255,.3)" : "var(--border-light)",
              borderRadius: 10, padding: "1px 6px" }}>
              {counts[t.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Homework list */}
      {list.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>
          No homework in this category.
        </div>
      ) : (
        list.map((hw) => {
          const b = STATUS_BADGE[hw.status] || { cls: "badge-gray", label: hw.status };
          const subColor = SUBJECT_COLORS[hw.subject] || "var(--secondary)";
          return (
            <div key={hw.id} className="par-hw-card" style={{ borderLeft: `4px solid ${subColor}` }}>
              <div className="par-hw-top">
                <div style={{ flex: 1 }}>
                  <div className="par-hw-title">{hw.title}</div>
                  <div className="par-hw-meta">
                    <span style={{ color: subColor, fontWeight: 600 }}>{hw.subject}</span>
                    {" · "}{hw.teacher}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <span className={`badge ${b.cls}`}>{b.label}</span>
                  <DueTag dueDate={hw.dueDate} status={hw.status} />
                </div>
              </div>

              <div className="par-hw-desc">{hw.description}</div>

              <div className="par-hw-footer">
                <div style={{ display: "flex", gap: 20, fontSize: 12, color: "var(--text-muted)" }}>
                  <span>📅 Assigned: <strong>{hw.assignedDate}</strong></span>
                  <span>⏰ Due: <strong>{hw.dueDate}</strong></span>
                  {hw.submittedAt && <span>📤 Submitted: <strong>{hw.submittedAt}</strong></span>}
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Max: {hw.maxMarks} marks</span>
                  <button className="btn btn-outlined btn-sm" onClick={() => setDetailHw(hw)}>
                    🔍 View Details
                  </button>
                </div>
              </div>

              {/* Reviewed score box */}
              {hw.status === "reviewed" && hw.marks !== null && (
                <div className="par-hw-reviewed">
                  <div className="par-hw-score">Score: {hw.marks}/{hw.maxMarks} ({Math.round((hw.marks/hw.maxMarks)*100)}%)</div>
                  {hw.remarks && <div className="par-hw-remark">📝 {hw.remarks}</div>}
                </div>
              )}

              {/* Submitted but not yet marked */}
              {hw.status === "submitted" && (
                <div style={{ marginTop: 10, padding: "10px 14px", background: "var(--primary-light)", borderRadius: 8, fontSize: 12, color: "var(--primary)", fontWeight: 600 }}>
                  ✅ Submitted on {hw.submittedAt} — awaiting review by teacher.
                </div>
              )}
            </div>
          );
        })
      )}

      {/* ══ Homework Detail Modal ══ */}
      {detailHw && (() => {
        const hw       = detailHw;
        const b        = STATUS_BADGE[hw.status] || { cls:"badge-gray", label: hw.status };
        const subColor = SUBJECT_COLORS[hw.subject] || "var(--secondary)";
        const pct      = hw.marks != null ? Math.round((hw.marks / hw.maxMarks) * 100) : null;

        /* Timeline steps */
        const TL = [
          { key:"assigned",  label:"Assigned",      done: true,                     icon:"📋", date: hw.assignedDate },
          { key:"submitted", label:"Submitted",      done: !!hw.submittedAt,         icon:"📤", date: hw.submittedAt  },
          { key:"reviewed",  label:"Reviewed",       done: hw.status==="reviewed",   icon:"✅", date: hw.status==="reviewed" ? hw.submittedAt : null },
        ];

        return (
          <div className="modal-overlay" onClick={() => setDetailHw(null)}>
            <div className="modal-box par-hw-detail-modal" onClick={(e) => e.stopPropagation()}>

              {/* Header */}
              <div className="modal-header">
                <div style={{ flex:1, minWidth:0 }}>
                  <div className="modal-title" style={{ fontSize:15 }}>{hw.title}</div>
                  <div className="modal-subtitle">
                    <span style={{ color: subColor, fontWeight:700 }}>{hw.subject}</span>
                    &nbsp;·&nbsp;{hw.teacher}
                  </div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span className={`badge ${b.cls}`}>{b.label}</span>
                  <button className="modal-close" onClick={() => setDetailHw(null)}><CloseIcon /></button>
                </div>
              </div>

              <div className="modal-body">

                {/* Timeline */}
                <div className="tkt-timeline" style={{ marginBottom:18 }}>
                  {TL.map((step, i) => (
                    <div key={step.key} className="tkt-timeline-step">
                      <div className={`tkt-tl-dot${step.done ? " done" : ""}${i === TL.filter(s=>s.done).length-1 ? " current" : ""}`}>
                        {step.done ? step.icon : i+1}
                      </div>
                      <div className={`tkt-tl-label${step.done ? " done" : ""}`}>{step.label}</div>
                      {step.date && <div style={{ fontSize:10, color:"var(--text-muted)", marginTop:2 }}>{step.date}</div>}
                      {i < TL.length-1 && <div className={`tkt-tl-line${TL[i+1].done ? " done" : ""}`} />}
                    </div>
                  ))}
                </div>

                {/* Info grid */}
                <div className="tkt-info-grid" style={{ gridTemplateColumns:"repeat(3,1fr)", marginBottom:16 }}>
                  <div className="tkt-info-cell">
                    <div className="tkt-info-label">Due Date</div>
                    <div className="tkt-info-value">{hw.dueDate}</div>
                  </div>
                  <div className="tkt-info-cell">
                    <div className="tkt-info-label">Max Marks</div>
                    <div className="tkt-info-value">{hw.maxMarks}</div>
                  </div>
                  <div className="tkt-info-cell">
                    <div className="tkt-info-label">Assigned On</div>
                    <div className="tkt-info-value">{hw.assignedDate}</div>
                  </div>
                </div>

                {/* Description */}
                <div className="tkt-section">
                  <div className="tkt-section-title">📝 Assignment Description</div>
                  <div className="tkt-section-body">{hw.description}</div>
                </div>

                {/* Score & Remarks (reviewed) */}
                {hw.status === "reviewed" && (
                  <div className="tkt-section" style={{ marginBottom:0 }}>
                    <div className="tkt-section-title">🏆 Result</div>
                    <div className="par-hw-detail-result">
                      <div className="par-hw-detail-score">
                        <div className="par-hw-detail-score-num" style={{ color: pct>=80?"var(--success)":pct>=60?"var(--warning)":"var(--danger)" }}>
                          {hw.marks}<span style={{ fontSize:16, color:"var(--text-muted)", fontWeight:400 }}>/{hw.maxMarks}</span>
                        </div>
                        <div style={{ fontSize:12, color:"var(--text-muted)", marginTop:4 }}>{pct}% — {hw.marks/hw.maxMarks>=0.8?"Excellent":hw.marks/hw.maxMarks>=0.6?"Good":"Needs Improvement"}</div>
                        <div style={{ marginTop:10, height:8, width:"100%", background:"var(--border)", borderRadius:4, overflow:"hidden" }}>
                          <div style={{ width:`${pct}%`, height:"100%", background: pct>=80?"var(--success)":pct>=60?"var(--warning)":"var(--danger)", borderRadius:4, transition:"width .5s" }} />
                        </div>
                      </div>
                      {hw.remarks && (
                        <div className="par-hw-detail-remark">
                          <div style={{ fontWeight:700, fontSize:12, marginBottom:6, color:"var(--text)" }}>💬 Teacher's Remarks</div>
                          <div style={{ fontSize:13, color:"var(--text)", lineHeight:1.6, fontStyle:"italic" }}>&ldquo;{hw.remarks}&rdquo;</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Submitted awaiting */}
                {hw.status === "submitted" && (
                  <div className="tkt-inprogress-banner" style={{ marginTop:0 }}>
                    📤 <strong>Submitted on {hw.submittedAt}</strong> — Awaiting review by the teacher.
                  </div>
                )}

                {/* Pending */}
                {hw.status === "pending" && (
                  <div className="tkt-awaiting-box" style={{ marginTop:0 }}>
                    ⏳ <strong>Not yet submitted.</strong> Please ensure {child} submits this assignment before the due date: <strong>{hw.dueDate}</strong>.
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button className="btn btn-outlined" onClick={() => setDetailHw(null)}>Close</button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default ParentHomework;

