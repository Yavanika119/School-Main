import { useState, useEffect } from "react";
import { mockTeachers, mockRooms, mockSubjects, mockTimeSlots, mockTimetable, mockClasses } from "../../../services/mock/mockData";

const DAYS_FULL = { MON:"Monday", TUE:"Tuesday", WED:"Wednesday", THU:"Thursday", FRI:"Friday", SAT:"Saturday" };

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);
const WarnIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);

const classSlots = mockTimeSlots.filter((s) => s.type === "class");

const AddClass = ({ isOpen, onClose, onSave, selectedSlot, defaultClassId = "" }) => {
  const [form, setForm] = useState({ subject: "", teacherId: "", roomId: "", classId: "", slotId: "" });
  const [errors, setErrors] = useState({});
  const [conflict, setConflict] = useState(null);

  /* Full form reset every time the modal opens — pre-fill slot + class */
  useEffect(() => {
    if (isOpen) {
      const matchedSlot = selectedSlot
        ? classSlots.find((s) => s.start === selectedSlot.start) || classSlots[0]
        : classSlots[0];
      setForm({
        subject: "",
        teacherId: "",
        roomId: "",
        classId: defaultClassId,
        slotId: matchedSlot?.id || "",
      });
      setErrors({});
      setConflict(null);
    }
  }, [isOpen, selectedSlot, defaultClassId]);

  if (!isOpen) return null;

  /* Live conflict check */
  const checkConflict = (teacherId, slotId, day) => {
    if (!teacherId || !slotId || !day) { setConflict(null); return; }
    const slot = classSlots.find((s) => s.id === slotId);
    const clash = mockTimetable.find(
      (e) => e.teacherId === teacherId && e.day === day && e.start === slot?.start
    );
    if (clash) {
      const cls = mockClasses.find((c) => c.id === clash.classId);
      setConflict(`${mockTeachers.find((t) => t.id === teacherId)?.name} is already teaching ${clash.subject} in ${cls?.label || clash.classId} at this time.`);
    } else {
      setConflict(null);
    }
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((f) => {
      const next = { ...f, [field]: val };
      checkConflict(
        field === "teacherId" ? val : next.teacherId,
        field === "slotId"    ? val : next.slotId,
        selectedSlot?.day
      );
      return next;
    });
    setErrors((err) => ({ ...err, [field]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.subject)   e.subject   = "Subject is required";
    if (!form.teacherId) e.teacherId = "Teacher is required";
    if (!form.roomId)    e.roomId    = "Room is required";
    if (!form.classId)   e.classId   = "Class is required";
    if (!form.slotId)    e.slotId    = "Time slot is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const slot      = classSlots.find((s) => s.id === form.slotId);
    const teacher   = mockTeachers.find((t) => t.id === form.teacherId);
    const className = mockClasses.find((c) => c.id === form.classId);
    onSave({
      subject:   form.subject,
      teacherId: form.teacherId,
      teacher:   teacher?.name,
      room:      form.roomId,
      classId:   form.classId,
      className: className?.label,
      day:       selectedSlot?.day,
      start:     slot?.start,
      end:       slot?.end,
      hasConflict: !!conflict,
    });
    setForm({ subject: "", teacherId: "", roomId: "", classId: "", slotId: "" });
    onClose();
  };

  const qualifiedTeachers = form.subject
    ? mockTeachers.filter((t) => !t.subjects || t.subjects.includes(form.subject))
    : mockTeachers;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box ac-modal" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-title">Add Class</div>
            {selectedSlot && (
              <div className="modal-subtitle">
                {DAYS_FULL[selectedSlot.day] || selectedSlot.day}
                {selectedSlot.label ? ` · ${selectedSlot.label}` : ""}
              </div>
            )}
          </div>
          <button className="modal-close" onClick={onClose}><CloseIcon /></button>
        </div>

        {/* Body */}
        <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 0 }}>

          {/* Conflict alert */}
          {conflict && (
            <div className="ac-conflict-banner">
              <WarnIcon />
              <span>{conflict}</span>
            </div>
          )}

          <div className="form-row">
            {/* Subject */}
            <div className="form-group">
              <label className="form-label">Subject *</label>
              <select className={`form-control${errors.subject ? " form-control-error" : ""}`}
                value={form.subject} onChange={handleChange("subject")}>
                <option value="">Select Subject</option>
                {mockSubjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.subject && <div className="form-error">{errors.subject}</div>}
            </div>

            {/* Class */}
            <div className="form-group">
              <label className="form-label">Class *</label>
              <select className={`form-control${errors.classId ? " form-control-error" : ""}`}
                value={form.classId} onChange={handleChange("classId")}>
                <option value="">Select Class</option>
                {mockClasses.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
              {errors.classId && <div className="form-error">{errors.classId}</div>}
            </div>
          </div>

          <div className="form-row">
            {/* Teacher */}
            <div className="form-group">
              <label className="form-label">
                Teacher *
                {form.subject && qualifiedTeachers.length < mockTeachers.length && (
                  <span className="ac-qual-badge"><CheckIcon /> Filtered by subject</span>
                )}
              </label>
              <select className={`form-control${errors.teacherId ? " form-control-error" : ""}`}
                value={form.teacherId} onChange={handleChange("teacherId")}>
                <option value="">Select Teacher</option>
                {qualifiedTeachers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              {errors.teacherId && <div className="form-error">{errors.teacherId}</div>}
            </div>

            {/* Room */}
            <div className="form-group">
              <label className="form-label">Room *</label>
              <select className={`form-control${errors.roomId ? " form-control-error" : ""}`}
                value={form.roomId} onChange={handleChange("roomId")}>
                <option value="">Select Room</option>
                {mockRooms.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
              {errors.roomId && <div className="form-error">{errors.roomId}</div>}
            </div>
          </div>

          {/* Time Slot */}
          <div className="form-group">
            <label className="form-label">Time Slot *</label>
            <select className={`form-control${errors.slotId ? " form-control-error" : ""}`}
              value={form.slotId} onChange={handleChange("slotId")}>
              <option value="">Select Time Slot</option>
              {classSlots.map((s) => (
                <option key={s.id} value={s.id}>{s.label} – {s.end.replace(":", "").replace(/^(\d{2})(\d{2})$/, (_, h, m) => `${(+h % 12 || 12).toString().padStart(2,"0")}:${m} ${+h < 12 ? "AM" : "PM"}`)}</option>
              ))}
            </select>
            {errors.slotId && <div className="form-error">{errors.slotId}</div>}
          </div>

        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-outlined" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}
            style={{ opacity: conflict ? 0.7 : 1 }}>
            {conflict ? "Save Anyway" : "Add Class"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddClass;