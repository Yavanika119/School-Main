import { useState } from "react";
import { mockHomeworkList, mockSubmissions, mockClasses, SUBJECT_COLORS } from "../../../services/mock/mockData";

const SUBJECTS = ["Mathematics","Biology","Physics","English","Chemistry","History","Art"];
const EMPTY_FORM = { title:"", subject:"Mathematics", classId:"cls-uuid-10A", dueDate:"", description:"", status:"draft" };

/* ── File helpers (shared with View Submissions modal) ── */
const getFileType = (name = "") => {
  if (/\.pdf$/i.test(name))                    return { label:"PDF", bg:"#FEE2E2", color:"#DC2626" };
  if (/\.docx?$/i.test(name))                  return { label:"DOC", bg:"#DBEAFE", color:"#2563EB" };
  if (/\.(png|jpe?g|gif|webp)$/i.test(name))  return { label:"IMG", bg:"#D1FAE5", color:"#059669" };
  if (/\.xlsx?$/i.test(name))                  return { label:"XLS", bg:"#FEF9C3", color:"#CA8A04" };
  return                                              { label:"FILE", bg:"#F3F4F6", color:"#374151" };
};

const handleDownloadFile = (fileName) => {
  const text = [
    `FILE: ${fileName}`,
    "Student Submission — School Management System",
    "Note: Placeholder file (demo mode).",
    `Generated: ${new Date().toLocaleString()}`,
  ].join("\n");
  const blob = new Blob([text], { type:"application/octet-stream" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = fileName;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
};

/* ── Icons ── */
const CloseIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const DownloadIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const statusBadge = (s) =>
  s === "published"
    ? <span className="badge badge-green">Published</span>
    : <span className="badge badge-gray">Draft</span>;

const Homework = () => {
  const [list,       setList]       = useState(mockHomeworkList);
  const [filter,     setFilter]     = useState("all");
  const [search,     setSearch]     = useState("");
  const [modal,      setModal]      = useState(false);
  const [form,       setForm]       = useState(EMPTY_FORM);
  const [editing,    setEditing]    = useState(null);
  const [formErrors, setFormErrors] = useState({});

  /* View Submissions state */
  const [viewHw,     setViewHw]     = useState(null);   // homework being viewed
  const [viewSubs,   setViewSubs]   = useState([]);      // local copy of submissions for viewHw
  const [gradeModal, setGradeModal] = useState(null);   // { subId, marks, remarks, maxMarks }
  const [subSearch,  setSubSearch]  = useState("");
  const [subFilter,  setSubFilter]  = useState("all");  // all | pending | approved | rejected

  const closeModal = () => { setModal(false); setFormErrors({}); };
  const openCreate = () => { setForm(EMPTY_FORM); setEditing(null); setFormErrors({}); setModal(true); };
  const openEdit   = (hw) => { setForm({ ...hw }); setEditing(hw.id); setFormErrors({}); setModal(true); };

  /* Inline validation */
  const validate = () => {
    const errs = {};
    if (!form.title.trim())  errs.title   = "Assignment title is required.";
    if (!form.dueDate)       errs.dueDate = "Due date is required.";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };
  const clearErr = (field) => setFormErrors((p) => ({ ...p, [field]: "" }));

  /* ── View Submissions handlers ── */
  const openView = (hw) => {
    setViewHw(hw);
    setViewSubs(mockSubmissions.filter((s) => s.hwId === hw.id));
    setSubSearch("");
    setSubFilter("all");
  };
  const closeView       = ()           => { setViewHw(null); setViewSubs([]); setGradeModal(null); };
  const updateViewSub   = (id, patch)  => setViewSubs((p) => p.map((s) => s.id === id ? { ...s, ...patch } : s));
  const openGrade       = (sub)        => setGradeModal({ subId: sub.id, marks: sub.marks ?? "", remarks: sub.remarks ?? "", maxMarks: sub.maxMarks });
  const saveGrade       = ()           => {
    updateViewSub(gradeModal.subId, { marks: Number(gradeModal.marks), remarks: gradeModal.remarks, status: "approved" });
    setGradeModal(null);
  };

  const handleSave = (publish = false) => {
    if (!validate()) return;
    const finalForm = { ...form, status: publish ? "published" : form.status };
    if (editing) {
      setList((p) => p.map((h) => h.id === editing ? { ...h, ...finalForm } : h));
    } else {
      const cls = mockClasses.find((c) => c.id === finalForm.classId);
      setList((p) => [
        ...p,
        { ...finalForm, id:`hw-${Date.now()}`, className: cls?.label || "",
          totalStudents:10, submitted:0,
          assignedDate: new Date().toISOString().split("T")[0] },
      ]);
    }
    closeModal();
  };

  const handleDelete = (id) => setList((p) => p.filter((h) => h.id !== id));
  const toggleStatus = (id) =>
    setList((p) => p.map((h) => h.id === id ? { ...h, status: h.status === "published" ? "draft" : "published" } : h));

  const filtered = list.filter((h) => {
    const matchFilter = filter === "all" || h.status === filter;
    const matchSearch = h.title.toLowerCase().includes(search.toLowerCase()) || h.subject.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  /* ── Derived values for View Submissions modal ── */
  const viewSubCounts = {
    all:      viewSubs.length,
    pending:  viewSubs.filter((s) => s.status === "pending").length,
    approved: viewSubs.filter((s) => s.status === "approved").length,
    rejected: viewSubs.filter((s) => s.status === "rejected").length,
  };
  const viewNotSubmitted = viewHw ? viewHw.totalStudents - viewSubs.length : 0;
  const viewPct          = viewHw && viewHw.totalStudents > 0
    ? Math.round((viewSubs.length / viewHw.totalStudents) * 100) : 0;
  const viewDisplaySubs  = viewSubs.filter((s) =>
    s.studentName.toLowerCase().includes(subSearch.toLowerCase()) &&
    (subFilter === "all" || s.status === subFilter)
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Homework Management</h1>
          <p className="page-subtitle">Create and manage homework assignments for your classes.</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={openCreate}>+ Create Homework</button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="hw-toolbar">
        <input className="form-control" style={{ width:240 }} placeholder="Search assignments…" value={search} onChange={(e) => setSearch(e.target.value)} />
        {["all","published","draft"].map((f) => (
          <button key={f} className={`btn ${filter === f ? "btn-primary" : "btn-outlined"} btn-sm`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <span style={{ marginLeft:"auto", fontSize:13, color:"var(--text-muted)" }}>{filtered.length} assignment{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="card" style={{ padding:40, textAlign:"center", color:"var(--text-muted)" }}>No assignments found.</div>
      ) : (
        <div className="hw-grid">
          {filtered.map((hw) => {
            const col = SUBJECT_COLORS[hw.subject] || { border:"var(--secondary)", bg:"var(--bg)" };
            const pct = hw.totalStudents > 0 ? Math.round((hw.submitted / hw.totalStudents) * 100) : 0;
            return (
              <div key={hw.id} className="hw-card" style={{ borderTop:`3px solid ${col.border}` }}>
                <div className="hw-card-top">
                  <div>
                    <div className="hw-card-title">{hw.title}</div>
                    <div className="hw-card-meta">{hw.subject} &bull; {hw.className}</div>
                  </div>
                  {statusBadge(hw.status)}
                </div>
                <div className="hw-card-desc">{hw.description.slice(0, 90)}{hw.description.length > 90 ? "…" : ""}</div>
                <div style={{ display:"flex", gap:12, marginBottom:12, fontSize:12, color:"var(--text-muted)" }}>
                  <span>📅 Due: <strong>{hw.dueDate}</strong></span>
                  <span>👥 {hw.submitted}/{hw.totalStudents} submitted</span>
                </div>
                <div className="hw-card-footer">
                  <div className="hw-progress">
                    <div className="hw-progress-label">{pct}% submitted</div>
                    <div className="hw-progress-bar"><div className="hw-progress-fill" style={{ width:`${pct}%` }} /></div>
                  </div>
                  <div className="hw-card-actions">
                    <button className="btn btn-primary btn-sm" onClick={() => openView(hw)}>👁 View</button>
                    <button className="btn btn-outlined btn-sm" onClick={() => toggleStatus(hw.id)} title={hw.status === "published" ? "Unpublish" : "Publish"}>
                      {hw.status === "published" ? "↓ Unpublish" : "↑ Publish"}
                    </button>
                    <button className="btn btn-outlined btn-sm" onClick={() => openEdit(hw)}>Edit</button>
                    <button className="btn btn-sm" style={{ background:"var(--danger-light)", color:"var(--danger)", border:"1px solid #FECACA" }} onClick={() => handleDelete(hw.id)}>✕</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Professional Create / Edit Modal ── */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box hw-modal" onClick={(e) => e.stopPropagation()}>

            {/* Header — subject-coloured icon + title */}
            <div className="modal-header">
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div
                  className="hw-modal-icon"
                  style={{ background: SUBJECT_COLORS[form.subject]?.bg || "#F3F4F6" }}
                >
                  📚
                </div>
                <div>
                  <div className="modal-title">
                    {editing ? "Edit Homework" : "Create Homework"}
                  </div>
                  <div className="modal-subtitle">
                    {editing
                      ? "Update the assignment details below"
                      : "Fill in the details to create a new assignment"}
                  </div>
                </div>
              </div>
              <button className="modal-close" onClick={closeModal}><CloseIcon /></button>
            </div>

            {/* Body */}
            <div className="modal-body">

              {/* Title */}
              <div className="form-group">
                <label className="form-label">Assignment Title *</label>
                <input
                  className={`form-control${formErrors.title ? " form-control-error" : ""}`}
                  value={form.title}
                  onChange={(e) => { setForm({ ...form, title: e.target.value }); clearErr("title"); }}
                  placeholder="e.g. Chapter 5 — Algebraic Expressions"
                />
                {formErrors.title && <div className="form-error">{formErrors.title}</div>}
              </div>

              {/* Subject + Class */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Subject *</label>
                  <select
                    className="form-control"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Class *</label>
                  <select
                    className="form-control"
                    value={form.classId}
                    onChange={(e) => setForm({ ...form, classId: e.target.value })}
                  >
                    {mockClasses.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </div>
              </div>

              {/* Due Date + Status */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Due Date *</label>
                  <input
                    type="date"
                    className={`form-control${formErrors.dueDate ? " form-control-error" : ""}`}
                    value={form.dueDate}
                    onChange={(e) => { setForm({ ...form, dueDate: e.target.value }); clearErr("dueDate"); }}
                  />
                  {formErrors.dueDate && <div className="form-error">{formErrors.dueDate}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select
                    className="form-control"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="draft">📝 Draft — visible only to you</option>
                    <option value="published">✅ Published — visible to students</option>
                  </select>
                </div>
              </div>

              {/* Description + character counter */}
              <div className="form-group" style={{ marginBottom:0 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                  <label className="form-label" style={{ marginBottom:0 }}>Description</label>
                  <span style={{
                    fontSize:11,
                    color: form.description.length > 450 ? "var(--danger)" : "var(--text-muted)",
                    fontWeight:600,
                  }}>
                    {form.description.length}/500
                  </span>
                </div>
                <textarea
                  className="form-control"
                  rows={4}
                  maxLength={500}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe the assignment, instructions, or any relevant notes for students…"
                  style={{ resize:"vertical", minHeight:96, lineHeight:1.6 }}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button className="btn btn-outlined" onClick={closeModal}>Cancel</button>
              <div style={{ display:"flex", gap:8 }}>
                <button className="btn btn-outlined" onClick={() => handleSave(false)}>
                  💾 Save as Draft
                </button>
                <button className="btn btn-primary" onClick={() => handleSave(true)}>
                  📢 Publish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══ View Submissions Modal ══ */}
      {viewHw && (
        <div className="modal-overlay" onClick={closeView}>
          <div className="modal-box hw-view-modal" onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <div className="modal-header">
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div className="hw-modal-icon"
                  style={{ background: SUBJECT_COLORS[viewHw.subject]?.bg || "#F3F4F6" }}>📚</div>
                <div>
                  <div className="modal-title">{viewHw.title}</div>
                  <div className="modal-subtitle">
                    {viewHw.subject} &nbsp;·&nbsp; {viewHw.className} &nbsp;·&nbsp; Due: {viewHw.dueDate}
                  </div>
                </div>
              </div>
              <button className="modal-close" onClick={closeView}><CloseIcon /></button>
            </div>

            <div className="modal-body">

              {/* Stats */}
              <div className="hw-view-stats">
                {[
                  { label:"Total Students", num: viewHw.totalStudents,   color:"var(--text)"    },
                  { label:"Submitted",      num: viewSubs.length,         color:"var(--primary)" },
                  { label:"Not Submitted",  num: viewNotSubmitted,        color:"var(--warning)" },
                  { label:"Approved",       num: viewSubCounts.approved,  color:"var(--success)" },
                ].map((s) => (
                  <div key={s.label} className="hw-view-stat">
                    <div className="hw-view-stat-num" style={{ color: s.color }}>{s.num}</div>
                    <div className="hw-view-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="hw-view-progress-wrap">
                <div className="hw-view-progress-bar">
                  <div className="hw-view-progress-fill"
                    style={{ width:`${viewPct}%`,
                      background: SUBJECT_COLORS[viewHw.subject]?.border || "var(--primary)" }} />
                </div>
                <span className="hw-view-progress-label">{viewPct}% submitted</span>
              </div>

              {/* Search + filter tabs */}
              <div className="hw-view-toolbar">
                <input className="form-control" style={{ flex:1, minWidth:0 }}
                  placeholder="Search student name…"
                  value={subSearch} onChange={(e) => setSubSearch(e.target.value)} />
                <div className="hw-view-tabs">
                  {[
                    { key:"all",      label:`All (${viewSubCounts.all})`           },
                    { key:"pending",  label:`Pending (${viewSubCounts.pending})`   },
                    { key:"approved", label:`Approved (${viewSubCounts.approved})` },
                    { key:"rejected", label:`Rejected (${viewSubCounts.rejected})` },
                  ].map((t) => (
                    <button key={t.key}
                      className={`btn btn-sm ${subFilter === t.key ? "btn-primary" : "btn-outlined"}`}
                      onClick={() => setSubFilter(t.key)}>{t.label}</button>
                  ))}
                </div>
              </div>

              {/* Submission cards */}
              <div className="hw-view-sub-list">
                {viewDisplaySubs.length === 0 ? (
                  <div className="hw-view-empty">
                    {viewSubs.length === 0
                      ? "No students have submitted this assignment yet."
                      : "No submissions match this filter."}
                  </div>
                ) : viewDisplaySubs.map((sub) => (
                  <div key={sub.id} className="hw-view-sub-card">

                    {/* Avatar */}
                    <div className="hw-view-avatar">{sub.avatar}</div>

                    {/* Info */}
                    <div className="hw-view-sub-info">
                      <div className="hw-view-sub-name">{sub.studentName}</div>
                      <div className="hw-view-sub-meta">
                        🕐 {sub.submittedAt}
                        {sub.fileUrl && (
                          <span className="hw-view-file-pill">
                            <span className="hw-view-file-badge"
                              style={{ background: getFileType(sub.fileUrl).bg, color: getFileType(sub.fileUrl).color }}>
                              {getFileType(sub.fileUrl).label}
                            </span>
                            <span className="hw-view-file-name" title={sub.fileUrl}>{sub.fileUrl}</span>
                            <button className="hw-view-file-dl" title="Download file"
                              onClick={() => handleDownloadFile(sub.fileUrl)}>
                              <DownloadIcon />
                            </button>
                          </span>
                        )}
                      </div>
                      {sub.remarks && <div className="hw-view-sub-remark">💬 {sub.remarks}</div>}
                    </div>

                    {/* Status + marks + actions */}
                    <div className="hw-view-sub-right">
                      <div className="hw-view-sub-badge-row">
                        {sub.status === "approved"
                          ? <span className="badge badge-green">Approved</span>
                          : sub.status === "rejected"
                            ? <span className="badge badge-red">Rejected</span>
                            : <span className="badge badge-orange">Pending</span>}
                        <span className="hw-view-sub-marks">
                          {sub.marks != null ? `${sub.marks}/${sub.maxMarks}` : `—/${sub.maxMarks}`}
                        </span>
                      </div>
                      <div className="hw-view-sub-actions">
                        {sub.status !== "approved" && (
                          <button className="btn btn-sm hw-view-btn-approve"
                            onClick={() => updateViewSub(sub.id, { status:"approved" })}>✓ Approve</button>
                        )}
                        {sub.status !== "rejected" && (
                          <button className="btn btn-sm hw-view-btn-reject"
                            onClick={() => updateViewSub(sub.id, { status:"rejected" })}>✕ Reject</button>
                        )}
                        <button className="btn btn-outlined btn-sm"
                          onClick={() => openGrade(sub)}>✎ Grade</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Not-submitted banner */}
              {viewNotSubmitted > 0 && (
                <div className="hw-view-not-submitted">
                  ⏳ <strong>{viewNotSubmitted}</strong> student{viewNotSubmitted !== 1 ? "s have" : " has"} not submitted yet.
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-outlined" onClick={closeView}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ Grade Submission Modal (nested above view modal) ══ */}
      {gradeModal && (
        <div className="modal-overlay" style={{ zIndex:1100 }} onClick={() => setGradeModal(null)}>
          <div className="modal-box" style={{ maxWidth:420, zIndex:1101 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Grade Submission</span>
              <button className="modal-close" onClick={() => setGradeModal(null)}><CloseIcon /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Marks (out of {gradeModal.maxMarks})</label>
                  <input type="number" className="form-control" min={0} max={gradeModal.maxMarks}
                    value={gradeModal.marks}
                    onChange={(e) => setGradeModal({ ...gradeModal, marks: e.target.value })} />
                </div>
                <div className="form-group" style={{ display:"flex", alignItems:"center", paddingTop:22 }}>
                  <span style={{ fontSize:13, color:"var(--text-muted)" }}>
                    {gradeModal.marks !== "" ? `${Math.round((gradeModal.marks / gradeModal.maxMarks) * 100)}%` : "—"}
                  </span>
                </div>
              </div>
              <div className="form-group" style={{ marginBottom:0 }}>
                <label className="form-label">Remarks / Feedback</label>
                <textarea className="form-control" rows={3} value={gradeModal.remarks}
                  onChange={(e) => setGradeModal({ ...gradeModal, remarks: e.target.value })}
                  placeholder="Add feedback for the student…" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outlined" onClick={() => setGradeModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveGrade}>Save &amp; Approve</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Homework;
