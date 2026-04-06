import { useState, useRef, useEffect, useCallback } from "react";
import { mockStudentHomework, SUBJECT_COLORS } from "../../../services/mock/mockData";

const STATUS_INFO = {
  pending:   { label:"Pending",   cls:"badge-orange", dot:"var(--warning)" },
  submitted: { label:"Submitted", cls:"badge-blue",   dot:"var(--primary)" },
  reviewed:  { label:"Reviewed",  cls:"badge-green",  dot:"var(--success)" },
};

/* ─── File attachment constants ──────────────────────────── */
const ALLOWED_MIME = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png", "image/jpeg", "image/jpg",
]);
const ALLOWED_EXT  = /\.(pdf|doc|docx|png|jpg|jpeg)$/i;
const MAX_BYTES    = 10 * 1024 * 1024; // 10 MB

const formatBytes = (b) => {
  if (b < 1024)           return `${b} B`;
  if (b < 1024 * 1024)    return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(1)} MB`;
};

const validateFile = (f) => {
  if (!ALLOWED_MIME.has(f.type) && !ALLOWED_EXT.test(f.name))
    return "Invalid file type. Please upload a PDF, DOC, DOCX, PNG or JPG.";
  if (f.size > MAX_BYTES)
    return `File too large (${formatBytes(f.size)}). Maximum allowed size is 10 MB.`;
  return null;
};

/* Coloured badge that reflects the file type */
const FileTypeBadge = ({ name }) => {
  let label = "FILE", bg = "#F3F4F6", color = "#374151";
  if (/\.pdf$/i.test(name))            { label = "PDF"; bg = "#FEE2E2"; color = "#DC2626"; }
  else if (/\.docx?$/i.test(name))     { label = "DOC"; bg = "#DBEAFE"; color = "#2563EB"; }
  else if (/\.(png|jpe?g)$/i.test(name)) { label = "IMG"; bg = "#D1FAE5"; color = "#059669"; }
  return (
    <div className="file-type-badge" style={{ background: bg, color }}>
      {label}
    </div>
  );
};

/* ─── SVG icons ─────────────────────────────────────────── */
const UploadIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 16 12 12 8 16"/>
    <line x1="12" y1="12" x2="12" y2="21"/>
    <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);
const ExternalLinkIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

/* ─── File Drop Zone component ───────────────────────────── */
const FileDropZone = ({ file, fileError, onFile, onRemove }) => {
  const inputRef               = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [thumbUrl, setThumbUrl] = useState(null);

  /* Generate / revoke thumbnail URL for images */
  useEffect(() => {
    if (file && /\.(png|jpe?g)$/i.test(file.name)) {
      const url = URL.createObjectURL(file);
      setThumbUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    setThumbUrl(null);
  }, [file]);

  const processFile = useCallback((f) => {
    if (!f) return;
    const err = validateFile(f);
    onFile(err ? null : f, err || null);
  }, [onFile]);

  /* Drag handlers */
  const onDragOver  = (e) => { e.preventDefault(); e.stopPropagation(); };
  const onDragEnter = (e) => { e.preventDefault(); e.stopPropagation(); setDragging(true);  };
  const onDragLeave = (e) => { e.preventDefault(); e.stopPropagation(); setDragging(false); };
  const onDrop      = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragging(false);
    processFile(e.dataTransfer.files[0]);
  };
  const onInputChange = (e) => {
    processFile(e.target.files[0]);
    e.target.value = ""; // allow re-selecting same file
  };

  /* Open file in new browser tab */
  const handleOpen = () => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  /* ── Render: file selected ── */
  if (file) {
    return (
      <div className="file-preview-card">
        {/* Left: type badge or image thumbnail */}
        {thumbUrl
          ? <img src={thumbUrl} alt="preview" className="file-thumb" />
          : <FileTypeBadge name={file.name} />
        }

        {/* Middle: file info */}
        <div className="file-preview-info">
          <div className="file-preview-name" title={file.name}>{file.name}</div>
          <div className="file-preview-meta">
            {formatBytes(file.size)}&ensp;·&ensp;
            {file.name.split(".").pop().toUpperCase()} file
          </div>
          <button className="file-open-btn" onClick={handleOpen}>
            <ExternalLinkIcon /> Click to preview
          </button>
        </div>

        {/* Right: remove */}
        <button className="file-remove-btn" onClick={onRemove} title="Remove file">
          <TrashIcon />
        </button>
      </div>
    );
  }

  /* ── Render: empty drop zone ── */
  return (
    <>
      <div
        className={`file-drop-zone${dragging ? " dragging" : ""}${fileError ? " has-error" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={onDragOver} onDragEnter={onDragEnter}
        onDragLeave={onDragLeave} onDrop={onDrop}
        role="button" tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
      >
        <div className={`file-drop-icon${dragging ? " dragging" : ""}`}>
          <UploadIcon />
        </div>
        <div className="file-drop-main">
          {dragging ? "Drop your file here" : "Click to upload or drag & drop your file here"}
        </div>
        <div className="file-drop-hint">PDF, DOC, DOCX, PNG, JPG &nbsp;·&nbsp; Up to 10 MB</div>
      </div>

      {/* Validation error */}
      {fileError && (
        <div className="file-error-msg">
          <span>⚠</span>
          <span>{fileError}</span>
        </div>
      )}

      {/* Hidden native file input */}
      <input
        ref={inputRef} type="file" hidden
        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
        onChange={onInputChange}
      />
    </>
  );
};

const StudentHomework = () => {
  const [list,      setList]      = useState(mockStudentHomework);
  const [filter,    setFilter]    = useState("all");
  const [modal,     setModal]     = useState(null);
  const [note,      setNote]      = useState("");
  const [file,      setFile]      = useState(null);   // File object
  const [fileError, setFileError] = useState(null);   // string | null

  const filtered = filter === "all" ? list : list.filter((h) => h.status === filter);

  /* Open modal — reset all fields */
  const openModal = (hw) => {
    setModal(hw);
    setNote("");
    setFile(null);
    setFileError(null);
  };

  /* Close modal — reset all fields */
  const closeModal = () => {
    setModal(null);
    setNote("");
    setFile(null);
    setFileError(null);
  };

  /* Called by FileDropZone when a file is chosen / dropped */
  const handleFile = useCallback((validFile, error) => {
    setFile(validFile);
    setFileError(error);
  }, []);

  const handleRemoveFile = useCallback(() => {
    setFile(null);
    setFileError(null);
  }, []);

  /* Submit — block if a file was attempted but failed validation */
  const handleSubmit = () => {
    if (fileError) return; // don't submit with a validation error pending
    setList((prev) =>
      prev.map((h) =>
        h.id === modal.id
          ? {
              ...h,
              status: "submitted",
              submittedAt: new Date().toISOString().split("T")[0],
              attachedFileName: file ? file.name : null,
              submissionNote:   note || null,
            }
          : h
      )
    );
    closeModal();
  };

  const counts = {
    all:       list.length,
    pending:   list.filter((h) => h.status === "pending").length,
    submitted: list.filter((h) => h.status === "submitted").length,
    reviewed:  list.filter((h) => h.status === "reviewed").length,
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Homework</h1>
          <p className="page-subtitle">Track and submit your homework assignments.</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["all", "pending", "submitted", "reviewed"].map((f) => (
          <button
            key={f}
            className={`btn btn-sm ${filter === f ? "btn-primary" : "btn-outlined"}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
          </button>
        ))}
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--text-muted)" }}>
          No assignments found.
        </div>
      ) : (
        filtered.map((hw) => {
          const col  = SUBJECT_COLORS[hw.subject] || { border: "var(--secondary)", bg: "var(--bg)" };
          const info = STATUS_INFO[hw.status];
          return (
            <div key={hw.id} className="shw-card" style={{ borderLeft: `4px solid ${col.border}` }}>
              <div className="shw-card-top">
                <div>
                  <div className="shw-card-title">{hw.title}</div>
                  <div className="shw-card-meta">
                    {hw.subject} &bull; {hw.teacher} &bull; Assigned {hw.assignedDate}
                  </div>
                </div>
                <span className={`badge ${info.cls}`}>{info.label}</span>
              </div>

              <div className="shw-card-desc">{hw.description}</div>

              {/* Reviewed result box */}
              {hw.status === "reviewed" && (
                <div className="shw-reviewed-box">
                  <div className="shw-reviewed-score">
                    Score: {hw.marks}/{hw.maxMarks} &nbsp;
                    ({Math.round((hw.marks / hw.maxMarks) * 100)}%)
                  </div>
                  <div className="shw-reviewed-remark">💬 &ldquo;{hw.remarks}&rdquo;</div>
                </div>
              )}

              {/* Submitted info */}
              {hw.status === "submitted" && (
                <div style={{ padding: "8px 12px", background: "var(--primary-light)", borderRadius: 8, fontSize: 12, color: "var(--primary)", fontWeight: 600, marginTop: 8 }}>
                  ✓ Submitted on {hw.submittedAt} — Awaiting review
                </div>
              )}

              <div className="shw-card-footer">
                <div className="shw-card-info">
                  📅 Due: <strong>{hw.dueDate}</strong>
                  {hw.maxMarks && <>&nbsp;&bull;&nbsp;Max Marks: <strong>{hw.maxMarks}</strong></>}
                </div>
                {hw.status === "pending" && (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => openModal(hw)}
                  >
                    ↑ Submit
                  </button>
                )}
                {hw.status === "submitted" && (
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Pending review</span>
                )}
                {hw.status === "reviewed" && (
                  <span className="badge badge-green">✓ Done</span>
                )}
              </div>
            </div>
          );
        })
      )}

      {/* ── Submit Homework Modal ── */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <div className="modal-header">
              <div>
                <div className="modal-title">Submit Homework</div>
                <div className="modal-subtitle">{modal.subject} &bull; {modal.className}</div>
              </div>
              <button className="modal-close" onClick={closeModal}><CloseIcon /></button>
            </div>

            <div className="modal-body">

              {/* Assignment info card */}
              <div className="shw-submit-info-card">
                <div className="shw-submit-info-title">{modal.title}</div>
                <div className="shw-submit-info-meta">
                  {modal.subject} &nbsp;·&nbsp; Due:&nbsp;<strong>{modal.dueDate}</strong>
                  {modal.maxMarks && <>&nbsp;·&nbsp; Max marks: <strong>{modal.maxMarks}</strong></>}
                </div>
              </div>

              {/* File attachment */}
              <div className="form-group">
                <label className="form-label">Attach File <span className="form-label-optional">(optional)</span></label>
                <FileDropZone
                  file={file}
                  fileError={fileError}
                  onFile={handleFile}
                  onRemove={handleRemoveFile}
                />
              </div>

              {/* Submission note */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Submission Note <span className="form-label-optional">(optional)</span></label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Add a note for your teacher…"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  style={{ resize: "vertical", minHeight: 80 }}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button className="btn btn-outlined" onClick={closeModal}>Cancel</button>
              <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={!!fileError}
                title={fileError ? "Fix the file error before submitting" : ""}
              >
                ↑ Submit Homework
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentHomework;
