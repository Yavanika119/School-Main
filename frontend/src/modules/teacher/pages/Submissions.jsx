import { useState } from "react";
import { mockSubmissions, mockHomeworkList } from "../../../services/mock/mockData";

const statusBadge = (s) => ({
  approved: <span className="badge badge-green">Approved</span>,
  rejected: <span className="badge badge-red">Rejected</span>,
  pending:  <span className="badge badge-orange">Pending</span>,
}[s] || null);

/* ── File type helper ─────────────────────────────────── */
const getFileType = (name = "") => {
  if (/\.pdf$/i.test(name))             return { label:"PDF", bg:"#FEE2E2", color:"#DC2626" };
  if (/\.docx?$/i.test(name))           return { label:"DOC", bg:"#DBEAFE", color:"#2563EB" };
  if (/\.(png|jpe?g|gif|webp)$/i.test(name)) return { label:"IMG", bg:"#D1FAE5", color:"#059669" };
  if (/\.xlsx?$/i.test(name))           return { label:"XLS", bg:"#FEF9C3", color:"#CA8A04" };
  return                                       { label:"FILE", bg:"#F3F4F6", color:"#374151" };
};

/* ── SVG Icons ────────────────────────────────────────── */
const EyeIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const DownloadIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

/* ── Mock download (creates a placeholder blob) ───────── */
const handleDownload = (fileName) => {
  const text = [
    "══════════════════════════════════════════════",
    `  FILE : ${fileName}`,
    "══════════════════════════════════════════════",
    "",
    "Student Submission — School Management System",
    "",
    "Note: This is a placeholder file generated in demo mode.",
    "In a production environment the actual submitted file",
    "would be served from the server.",
    "",
    `Generated: ${new Date().toLocaleString()}`,
  ].join("\n");
  const blob = new Blob([text], { type: "application/octet-stream" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const Submissions = () => {
  const [subs,       setSubs]       = useState(mockSubmissions);
  const [hwId,       setHwId]       = useState("hw-001");
  const [search,     setSearch]     = useState("");
  const [modal,      setModal]      = useState(null);      // grade modal
  const [previewSub, setPreviewSub] = useState(null);      // file preview modal

  const filtered = subs.filter((s) =>
    s.hwId === hwId && s.studentName.toLowerCase().includes(search.toLowerCase())
  );

  const hw = mockHomeworkList.find((h) => h.id === hwId);
  const counts = filtered.reduce((a, s) => { a[s.status] = (a[s.status] || 0) + 1; return a; }, {});

  const updateSub = (id, patch) =>
    setSubs((p) => p.map((s) => s.id === id ? { ...s, ...patch } : s));

  const openRemarks = (sub) =>
    setModal({ subId: sub.id, marks: sub.marks ?? "", remarks: sub.remarks ?? "", maxMarks: sub.maxMarks });

  const saveRemarks = () => {
    updateSub(modal.subId, { marks: Number(modal.marks), remarks: modal.remarks, status:"approved" });
    setModal(null);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Submissions & Grading</h1>
          <p className="page-subtitle">Review, approve and grade student homework submissions.</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="sub-toolbar">
        <select className="tt-filter-select" value={hwId} onChange={(e) => setHwId(e.target.value)}>
          {mockHomeworkList.map((h) => (
            <option key={h.id} value={h.id}>{h.title} ({h.className})</option>
          ))}
        </select>
        <input className="form-control" style={{ width:220 }} placeholder="Search student…"
          value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {/* Stats */}
      <div className="sub-stats">
        {[
          { label:"Total",    num: filtered.length,           color:"var(--text)" },
          { label:"Pending",  num: counts.pending  || 0,      color:"var(--warning)" },
          { label:"Approved", num: counts.approved || 0,      color:"var(--success)" },
          { label:"Rejected", num: counts.rejected || 0,      color:"var(--danger)"  },
        ].map((s) => (
          <div key={s.label} className="sub-stat">
            <div className="sub-stat-num" style={{ color: s.color }}>{s.num}</div>
            <div className="sub-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      {hw && (
        <div style={{ fontSize:13, color:"var(--text-muted)", marginBottom:12 }}>
          📘 <strong>{hw.title}</strong> &bull; Max Marks: {hw.totalStudents > 0 ? "20" : "—"} &bull; Due: {hw.dueDate}
        </div>
      )}

      <div className="card" style={{ overflow:"hidden" }}>
        <table className="data-table">
          <thead>
            <tr><th>Student</th><th>Submitted At</th><th>File</th><th>Status</th><th>Marks</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign:"center", color:"var(--text-muted)", padding:32 }}>No submissions found.</td></tr>
            ) : filtered.map((sub) => (
              <tr key={sub.id}>
                <td>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div className="avatar avatar-sm" style={{ background:"var(--secondary)" }}>{sub.avatar}</div>
                    <span style={{ fontWeight:600 }}>{sub.studentName}</span>
                  </div>
                </td>
                <td style={{ color:"var(--text-muted)" }}>{sub.submittedAt}</td>
                <td>
                  {sub.fileUrl ? (
                    <div className="sub-file-cell">
                      {/* Coloured type badge */}
                      <div className="sub-file-type"
                        style={{ background: getFileType(sub.fileUrl).bg, color: getFileType(sub.fileUrl).color }}>
                        {getFileType(sub.fileUrl).label}
                      </div>
                      {/* Truncated filename */}
                      <span className="sub-file-name" title={sub.fileUrl}>{sub.fileUrl}</span>
                      {/* Action buttons */}
                      <div className="sub-file-actions">
                        <button className="sub-file-btn" title="Preview file"
                          onClick={() => setPreviewSub(sub)}>
                          <EyeIcon />
                        </button>
                        <button className="sub-file-btn sub-file-btn-dl" title="Download file"
                          onClick={() => handleDownload(sub.fileUrl)}>
                          <DownloadIcon />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <span style={{ fontSize:12, color:"var(--text-muted)" }}>No file</span>
                  )}
                </td>
                <td>{statusBadge(sub.status)}</td>
                <td>
                  {sub.marks != null
                    ? <strong>{sub.marks}/{sub.maxMarks}</strong>
                    : <span style={{ color:"var(--text-muted)" }}>—</span>}
                  {sub.remarks && <div style={{ fontSize:11, color:"var(--text-muted)", marginTop:2 }}>{sub.remarks}</div>}
                </td>
                <td>
                  <div style={{ display:"flex", gap:6 }}>
                    <button className="btn btn-sm" style={{ background:"var(--success-light)", color:"var(--success)", border:"1px solid #BBF7D0" }}
                      onClick={() => updateSub(sub.id, { status:"approved" })}>✓ Approve</button>
                    <button className="btn btn-sm" style={{ background:"var(--danger-light)", color:"var(--danger)", border:"1px solid #FECACA" }}
                      onClick={() => updateSub(sub.id, { status:"rejected" })}>✕ Reject</button>
                    <button className="btn btn-outlined btn-sm" onClick={() => openRemarks(sub)}>✎ Grade</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Remarks / Grading Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Grade Submission</span>
              <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Marks (out of {modal.maxMarks})</label>
                  <input type="number" className="form-control" min={0} max={modal.maxMarks}
                    value={modal.marks} onChange={(e) => setModal({ ...modal, marks: e.target.value })} />
                </div>
                <div className="form-group" style={{ display:"flex", alignItems:"center", paddingTop:22 }}>
                  <span style={{ fontSize:13, color:"var(--text-muted)" }}>
                    {modal.marks !== "" ? `${Math.round((modal.marks / modal.maxMarks) * 100)}%` : "—"}
                  </span>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Remarks</label>
                <textarea className="form-control" rows={3} value={modal.remarks}
                  onChange={(e) => setModal({ ...modal, remarks: e.target.value })}
                  placeholder="Add feedback for the student…" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outlined" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-primary"  onClick={saveRemarks}>Save & Approve</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Submissions;

