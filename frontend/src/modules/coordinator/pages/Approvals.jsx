import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const TYPE_TABS = [
  { key:"all",      label:"All"         },
  { key:"homework", label:"📚 Homework" },
  { key:"report",   label:"📋 Reports"  },
];

/* ── Approve/Reject Modal ─────────────────────────────────── */
const Modal = ({ item, action, onClose, onConfirm }) => {
  const [remarks, setRemarks] = useState("");
  if (!item) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"var(--surface)", borderRadius:12, padding:"28px 32px", width:480, boxShadow:"0 20px 60px rgba(0,0,0,.25)" }}>
        <div style={{ fontWeight:700, fontSize:16, marginBottom:6, color: action==="approve" ? "var(--success)" : "var(--danger)" }}>
          {action === "approve" ? "✅ Approve Submission" : "❌ Reject Submission"}
        </div>
        <div style={{ fontSize:13, color:"var(--text-muted)", marginBottom:16 }}>{item.title} — by {item.teacher}</div>
        <div className="form-group">
          <label className="form-label">Remarks {action==="reject" ? "(required)" : "(optional)"}</label>
          <textarea className="form-control" rows={3}
            placeholder={action==="approve" ? "Add any comments for the teacher…" : "Explain why this is being rejected…"}
            value={remarks} onChange={(e) => setRemarks(e.target.value)}
          />
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:20 }}>
          <button className="btn btn-outlined" onClick={onClose}>Cancel</button>
          <button
            className={`btn ${action==="approve" ? "btn-primary" : "btn-danger"}`}
            onClick={() => { if (action==="reject" && !remarks.trim()) { alert("Please enter rejection reason."); return; } onConfirm(remarks); }}
          >
            {action === "approve" ? "✅ Confirm Approve" : "❌ Confirm Reject"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── Main component ────────────────────────────────────────── */
const Approvals = () => {
  /* Shared state from CoordinatorLayout so sidebar badge stays in sync */
  const { approvalItems: items, setApprovalItems: setItems } = useOutletContext();
  const [tab,      setTab]      = useState("all");
  const [modal,    setModal]    = useState(null);   // { item, action }
  const [history,  setHistory]  = useState([]);

  const pending  = items.filter((i) => i.status === "pending");
  const approved = items.filter((i) => i.status === "approved");
  const rejected = items.filter((i) => i.status === "rejected");

  const filtered = (tab === "all" ? items : items.filter((i) => i.type === tab))
    .sort((a, b) => {
      const pri = { high:0, medium:1, low:2 };
      if (a.status !== b.status) return a.status === "pending" ? -1 : 1;
      return pri[a.priority] - pri[b.priority];
    });

  const handleConfirm = (remarks) => {
    const { item, action } = modal;
    setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, status: action === "approve" ? "approved" : "rejected", remarks } : i));
    setHistory((prev) => [{ ...item, action, remarks, at: new Date().toLocaleTimeString() }, ...prev]);
    setModal(null);
  };

  return (
    <div>
      <Modal item={modal?.item} action={modal?.action} onClose={() => setModal(null)} onConfirm={handleConfirm} />

      <div className="page-header">
        <div>
          <h1 className="page-title">Approvals &amp; Quality Control</h1>
          <p className="page-subtitle">Review and approve homework assignments and report submissions from teachers.</p>
        </div>
      </div>

      {/* Summary */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:24 }}>
        {[
          { label:"Pending Review", val:pending.length,  icon:"⏳", color:"#D97706", bg:"#FFFBEB" },
          { label:"Approved",       val:approved.length, icon:"✅", color:"#16A34A", bg:"#F0FDF4" },
          { label:"Rejected",       val:rejected.length, icon:"❌", color:"#DC2626", bg:"#FEF2F2" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:46, height:46, borderRadius:12, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize:26, fontWeight:700, color:s.color, lineHeight:1 }}>{s.val}</div>
              <div style={{ fontSize:11, color:"var(--text-muted)", fontWeight:600, marginTop:4 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Type tabs */}
      <div className="par-notif-tabs" style={{ marginBottom:20 }}>
        {TYPE_TABS.map((t) => {
          const cnt = t.key==="all" ? items.length : items.filter((i)=>i.type===t.key).length;
          return (
            <button key={t.key} className={`par-notif-tab${tab===t.key?" active":""}`} onClick={() => setTab(t.key)}>
              {t.label} <span style={{ marginLeft:4, fontSize:11, fontWeight:700, background:tab===t.key?"rgba(255,255,255,.3)":"var(--border-light)", borderRadius:10, padding:"1px 5px" }}>{cnt}</span>
            </button>
          );
        })}
      </div>

      {/* Approval cards */}
      {filtered.map((item) => {
        const isDone = item.status !== "pending";
        return (
          <div key={item.id} className={`crd-appr-card priority-${item.priority}`} style={{ opacity: isDone ? .75 : 1 }}>
            <div className="crd-appr-top">
              <div style={{ flex:1 }}>
                <div className="crd-appr-title">{item.title}</div>
                <div className="crd-appr-meta">
                  <span className={`crd-type-badge ${item.type}`}>{item.type}</span>
                  {" "}· {item.teacher} · {item.subject} · {item.className} · Submitted: {item.submittedAt}
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:6, alignItems:"flex-end" }}>
                <span className={`crd-priority-badge ${item.priority}`}>{item.priority}</span>
                {item.status !== "pending" && (
                  <span className={`badge ${item.status==="approved"?"badge-green":"badge-red"}`} style={{ textTransform:"capitalize" }}>
                    {item.status==="approved"?"✅ Approved":"❌ Rejected"}
                  </span>
                )}
              </div>
            </div>

            <div className="crd-appr-desc">{item.description}</div>

            {/* Remarks after action */}
            {item.remarks && (
              <div style={{ marginBottom:12, padding:"10px 14px", background: item.status==="approved"?"var(--success-light)":"var(--danger-light)", borderRadius:8, fontSize:12, color: item.status==="approved"?"var(--success)":"var(--danger)" }}>
                <strong>Coordinator Note:</strong> {item.remarks}
              </div>
            )}

            {/* Action buttons — only for pending */}
            {!isDone && (
              <div className="crd-appr-actions">
                <button className="btn btn-outlined btn-sm" style={{ color:"var(--danger)", borderColor:"var(--danger)" }}
                  onClick={() => setModal({ item, action:"reject" })}>
                  ❌ Reject
                </button>
                <button className="btn btn-primary btn-sm" style={{ background:"var(--success)", borderColor:"var(--success)" }}
                  onClick={() => setModal({ item, action:"approve" })}>
                  ✅ Approve
                </button>
              </div>
            )}
          </div>
        );
      })}

      {/* Recent action history */}
      {history.length > 0 && (
        <div className="card" style={{ padding:"16px 20px", marginTop:24 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:14 }}>🕓 Recent Actions (This Session)</div>
          {history.map((h, i) => (
            <div key={i} style={{ display:"flex", gap:12, alignItems:"center", padding:"10px 0", borderBottom:"1px solid var(--border)" }}>
              <span style={{ fontSize:18 }}>{h.action==="approve"?"✅":"❌"}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:600 }}>{h.title}</div>
                <div style={{ fontSize:11, color:"var(--text-muted)" }}>{h.teacher} · {h.action==="approve"?"Approved":"Rejected"} at {h.at}</div>
                {h.remarks && <div style={{ fontSize:11, color:"var(--text-muted)", fontStyle:"italic" }}>"{h.remarks}"</div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Approvals;

