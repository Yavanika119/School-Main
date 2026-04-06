import { useState, useEffect, useCallback } from "react";
import { mockMarks, mockExams } from "../../../services/mock/mockData";
import { saveDraftMarks, publishMarks } from "../../../services/marksService";

/* ── Grade helpers ──────────────────────────────────────── */
const calcGrade = (m, max) => {
  const p = (m / max) * 100;
  if (p >= 90) return "A+";
  if (p >= 80) return "A";
  if (p >= 70) return "B+";
  if (p >= 60) return "B";
  if (p >= 50) return "C";
  if (p >= 40) return "D";
  return "F";
};

const gradeClass = (g) => {
  if (g.startsWith("A")) return "grade-A";
  if (g.startsWith("B")) return "grade-B";
  if (g.startsWith("C")) return "grade-C";
  if (g.startsWith("D")) return "grade-D";
  return "grade-F";
};

/* ── Inline Toast ───────────────────────────────────────── */
const Toast = ({ toast }) => {
  if (!toast) return null;
  const palette = {
    success: { bg:"var(--success-light)", color:"var(--success)", border:"var(--success)" },
    error:   { bg:"var(--danger-light)",  color:"var(--danger)",  border:"var(--danger)"  },
    info:    { bg:"var(--primary-light)", color:"var(--primary)", border:"var(--primary)" },
    warning: { bg:"#FFFBEB",             color:"var(--warning)", border:"var(--warning)" },
  }[toast.type] || {};
  const icon = { success:"✓", error:"✕", info:"ℹ", warning:"⚠" }[toast.type];
  return (
    <div className="page-toast" style={{ background:palette.bg, color:palette.color, borderColor:palette.border }}>
      {icon} {toast.message}
    </div>
  );
};

/* ── Confirm Publish Dialog ─────────────────────────────── */
const ConfirmDialog = ({ message, onConfirm, onCancel, loading }) => (
  <div className="modal-overlay" onClick={onCancel}>
    <div className="modal-box" style={{ maxWidth:440 }} onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <div className="modal-title">📢 Confirm Publish</div>
      </div>
      <div className="modal-body">
        <p style={{ fontSize:14, color:"var(--text)", lineHeight:1.6 }}>{message}</p>
      </div>
      <div className="modal-footer">
        <button className="btn btn-outlined" onClick={onCancel} disabled={loading}>Cancel</button>
        <button className="btn btn-primary"  onClick={onConfirm} disabled={loading}>
          {loading ? <><span className="btn-spinner" /> Publishing…</> : "Yes, Publish"}
        </button>
      </div>
    </div>
  </div>
);

/* ══════════════════════════════════════════════════════════
   MARKS PAGE
   ══════════════════════════════════════════════════════════ */
const Marks = () => {
  const [examId,      setExamId]      = useState("ex-001");
  const [entries,     setEntries]     = useState(mockMarks);
  /* "idle" | "draft" | "published" */
  const [markStatus,  setMarkStatus]  = useState("idle");
  const [loading,     setLoading]     = useState(null); // null | "draft" | "publish"
  const [toast,       setToast]       = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  /* Auto-dismiss toast */
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(id);
  }, [toast]);

  const showToast = useCallback((type, message) => setToast({ type, message }), []);

  const exam = mockExams.find((e) => e.id === examId);
  const rows = entries.filter((e) => e.examId === examId);

  /* Reset status when exam changes */
  const handleExamChange = (id) => {
    setExamId(id);
    setMarkStatus("idle");
    setToast(null);
  };

  const changeMarks = (sid, val) => {
    const num = Math.max(0, Math.min(Number(val), exam?.maxMarks || 100));
    setEntries((prev) =>
      prev.map((e) =>
        e.examId === examId && e.studentId === sid
          ? { ...e, marks: val === "" ? "" : num, grade: val === "" ? "" : calcGrade(num, exam.maxMarks) }
          : e
      )
    );
    setMarkStatus("idle");
    setToast(null);
  };

  /* Validate: every row must have a numeric mark */
  const validateRows = () => {
    const empty = rows.filter((r) => r.marks === "" || r.marks === null || r.marks === undefined);
    if (empty.length > 0) {
      showToast("warning", `${empty.length} student(s) have no marks entered. Please fill in all marks.`);
      return false;
    }
    return true;
  };

  /* Save Draft */
  const handleDraft = async () => {
    if (!validateRows()) return;
    setLoading("draft");
    setToast(null);
    try {
      const payload = rows.map(({ studentId, marks, grade }) => ({ studentId, marks, grade }));
      await saveDraftMarks({ examId, entries: payload });
      setMarkStatus("draft");
      showToast("success", "Draft saved. Marks are not visible to students yet.");
    } catch (err) {
      showToast("error", err.message || "Failed to save draft. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  /* Publish — opens confirm dialog first */
  const handlePublishConfirmed = async () => {
    setLoading("publish");
    setToast(null);
    try {
      const payload = rows.map(({ studentId, marks, grade }) => ({ studentId, marks, grade }));
      await publishMarks({ examId, entries: payload });
      setMarkStatus("published");
      setConfirmOpen(false);
      showToast("success", "Marks published! Students and parents have been notified.");
    } catch (err) {
      showToast("error", err.message || "Failed to publish. Please try again.");
      setConfirmOpen(false);
    } finally {
      setLoading(null);
    }
  };

  const handlePublish = () => {
    if (!validateRows()) return;
    setConfirmOpen(true);
  };

  const avg = rows.length
    ? Math.round(rows.reduce((a, r) => a + (Number(r.marks) || 0), 0) / rows.length)
    : 0;
  const highest = rows.length ? Math.max(...rows.map((r) => Number(r.marks) || 0)) : 0;
  const passed  = rows.filter((r) => Number(r.marks) >= (exam?.maxMarks || 100) * 0.4).length;

  return (
    <div>
      {/* Confirm publish dialog */}
      {confirmOpen && (
        <ConfirmDialog
          message={`You are about to publish marks for "${exam?.name} — ${exam?.subject}" (${rows.length} students). This will notify students and parents. This action cannot be undone.`}
          onConfirm={handlePublishConfirmed}
          onCancel={() => setConfirmOpen(false)}
          loading={loading === "publish"}
        />
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Bulk Marks Entry</h1>
          <p className="page-subtitle">Enter and publish subject-wise marks for exams.</p>
        </div>
        <Toast toast={toast} />
      </div>

      {/* Toolbar */}
      <div className="marks-toolbar">
        <select className="tt-filter-select" value={examId} onChange={(e) => handleExamChange(e.target.value)}>
          {mockExams.map((ex) => (
            <option key={ex.id} value={ex.id}>{ex.name} — {ex.subject} ({ex.className})</option>
          ))}
        </select>
        {exam && (
          <span style={{ fontSize:13, color:"var(--text-muted)" }}>
            Max Marks: <strong>{exam.maxMarks}</strong> &bull; Date: <strong>{exam.date}</strong>
          </span>
        )}
      </div>

      {/* Quick stats */}
      {exam && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
          {[
            { label:"Class Average",   val:`${avg}/${exam.maxMarks}`,   color:"var(--primary)" },
            { label:"Highest Score",   val:highest,                     color:"var(--success)" },
            { label:"Students Passed", val:`${passed}/${rows.length}`,  color:"var(--success)" },
            { label:"Status",
              val: markStatus === "published" ? "Published" : markStatus === "draft" ? "Draft Saved" : "Not Saved",
              color: markStatus === "published" ? "var(--success)" : markStatus === "draft" ? "var(--warning)" : "var(--text-muted)" },
          ].map((s) => (
            <div key={s.label} className="sub-stat">
              <div className="sub-stat-num" style={{ color:s.color }}>{s.val}</div>
              <div className="sub-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Marks Table */}
      <div className="card" style={{ overflow:"hidden" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th><th>Student</th>
              <th style={{ textAlign:"center" }}>Marks {exam ? `(/ ${exam.maxMarks})` : ""}</th>
              <th style={{ textAlign:"center" }}>%</th>
              <th style={{ textAlign:"center" }}>Grade</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const pct = r.marks !== "" ? Math.round((Number(r.marks) / (exam?.maxMarks || 100)) * 100) : null;
              const grade = r.marks !== "" ? calcGrade(Number(r.marks), exam?.maxMarks || 100) : "";
              const isErr = r.marks !== "" && (Number(r.marks) < 0 || Number(r.marks) > (exam?.maxMarks || 100));
              return (
                <tr key={r.studentId}>
                  <td style={{ color:"var(--text-muted)", width:40 }}>{i + 1}</td>
                  <td>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div className="avatar avatar-sm" style={{ background:"var(--secondary)" }}>{r.avatar}</div>
                      <span style={{ fontWeight:600 }}>{r.studentName}</span>
                    </div>
                  </td>
                  <td style={{ textAlign:"center" }}>
                    <input
                      type="number"
                      className={`marks-input ${isErr ? "error" : ""}`}
                      value={r.marks}
                      min={0}
                      max={exam?.maxMarks || 100}
                      onChange={(e) => changeMarks(r.studentId, e.target.value)}
                    />
                  </td>
                  <td style={{ textAlign:"center", color:"var(--text-muted)", fontSize:13 }}>
                    {pct !== null ? `${pct}%` : "—"}
                  </td>
                  <td style={{ textAlign:"center" }}>
                    {grade ? <span className={`grade-pill ${gradeClass(grade)}`}>{grade}</span> : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="marks-publish-bar">
          {/* Save Draft — keeps marks private, can be edited later */}
          <button
            className="btn btn-outlined"
            onClick={handleDraft}
            disabled={!!loading || markStatus === "published"}
            title={markStatus === "published" ? "Already published — cannot save as draft" : "Save marks privately"}
          >
            {loading === "draft" ? (
              <><span className="btn-spinner" /> Saving Draft…</>
            ) : "💾 Save Draft"}
          </button>

          {/* Save & Publish — finalises and notifies students */}
          <button
            className="btn btn-primary"
            onClick={handlePublish}
            disabled={!!loading || markStatus === "published"}
            title={markStatus === "published" ? "Already published" : "Publish marks to students"}
          >
            {loading === "publish" ? (
              <><span className="btn-spinner" /> Publishing…</>
            ) : markStatus === "published" ? "✓ Published" : "📢 Save & Publish"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Marks;

