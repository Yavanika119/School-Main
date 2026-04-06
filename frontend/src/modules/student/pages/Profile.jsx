import { useState } from "react";
import { mockCurrentStudent } from "../../../services/mock/mockData";

const Field = ({ label, value, editing, onChange }) => (
  <div className="profile-field-row">
    <span className="profile-field-label">{label}</span>
    {editing ? (
      <input
        className="profile-edit-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : (
      <span className="profile-field-value">{value || "—"}</span>
    )}
  </div>
);

const StudentProfile = () => {
  const [editing, setEditing] = useState(false);
  const [saved,   setSaved]   = useState(false);
  const [info,    setInfo]    = useState({ ...mockCurrentStudent });

  const set = (key) => (val) => setInfo((p) => ({ ...p, [key]: val }));

  const handleSave = () => { setSaved(true); setEditing(false); setTimeout(() => setSaved(false), 3000); };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Personal and academic information.</p>
        </div>
        <div className="page-header-actions">
          {saved && <span className="badge badge-green" style={{ alignSelf:"center", padding:"7px 16px", fontSize:13 }}>✓ Saved</span>}
          {editing ? (
            <>
              <button className="btn btn-outlined" onClick={() => { setInfo({ ...mockCurrentStudent }); setEditing(false); }}>Cancel</button>
              <button className="btn btn-primary"  onClick={handleSave}>Save Changes</button>
            </>
          ) : (
            <button className="btn btn-outlined" onClick={() => setEditing(true)}>✎ Edit Profile</button>
          )}
        </div>
      </div>

      {/* Header card */}
      <div className="profile-header-card">
        <div className="profile-av">{info.avatar}</div>
        <div>
          <div className="profile-name">{info.name}</div>
          <div className="profile-class">{info.className}</div>
          <div className="profile-roll">Roll No. {info.rollNumber} &bull; {info.house}</div>
        </div>
        <div style={{ marginLeft:"auto", display:"flex", gap:10 }}>
          <div style={{ textAlign:"center", background:"rgba(255,255,255,.15)", borderRadius:10, padding:"12px 20px" }}>
            <div style={{ fontSize:20, fontWeight:700 }}>10</div>
            <div style={{ fontSize:11, opacity:.8 }}>Grade</div>
          </div>
          <div style={{ textAlign:"center", background:"rgba(255,255,255,.15)", borderRadius:10, padding:"12px 20px" }}>
            <div style={{ fontSize:20, fontWeight:700 }}>A</div>
            <div style={{ fontSize:11, opacity:.8 }}>Section</div>
          </div>
          <div style={{ textAlign:"center", background:"rgba(255,255,255,.15)", borderRadius:10, padding:"12px 20px" }}>
            <div style={{ fontSize:20, fontWeight:700 }}>2022</div>
            <div style={{ fontSize:11, opacity:.8 }}>Admitted</div>
          </div>
        </div>
      </div>

      <div className="profile-body">
        {/* Personal Details */}
        <div className="profile-section">
          <div className="profile-section-title">👤 Personal Details</div>
          <Field label="Full Name"    value={info.name}        editing={editing} onChange={set("name")} />
          <Field label="Date of Birth" value={info.dob}        editing={editing} onChange={set("dob")} />
          <Field label="Gender"       value={info.gender}      editing={false}   onChange={() => {}} />
          <Field label="Blood Group"  value={info.bloodGroup}  editing={editing} onChange={set("bloodGroup")} />
          <Field label="Phone"        value={info.phone}       editing={editing} onChange={set("phone")} />
          <Field label="Email"        value={info.email}       editing={editing} onChange={set("email")} />
          <Field label="Address"      value={info.address}     editing={editing} onChange={set("address")} />
        </div>

        {/* Academic Info */}
        <div className="profile-section">
          <div className="profile-section-title">🎓 Academic Information</div>
          <Field label="Class"         value={info.className}    editing={false} onChange={() => {}} />
          <Field label="Section"       value={info.section}      editing={false} onChange={() => {}} />
          <Field label="Roll Number"   value={info.rollNumber}   editing={false} onChange={() => {}} />
          <Field label="Admission Year"value={info.admissionYear}editing={false} onChange={() => {}} />
          <Field label="House"         value={info.house}        editing={false} onChange={() => {}} />
          <Field label="Class Teacher" value={info.classTeacher} editing={false} onChange={() => {}} />
        </div>

        {/* Parent / Guardian */}
        <div className="profile-section">
          <div className="profile-section-title">👨‍👩‍👧 Parent / Guardian</div>
          <Field label="Parent Name"  value={info.parentName}  editing={editing} onChange={set("parentName")} />
          <Field label="Relation"     value={info.relation}    editing={editing} onChange={set("relation")} />
          <Field label="Phone"        value={info.parentPhone} editing={editing} onChange={set("parentPhone")} />
          <Field label="Email"        value={info.parentEmail} editing={editing} onChange={set("parentEmail")} />
        </div>

        {/* Quick Stats */}
        <div className="profile-section">
          <div className="profile-section-title">📊 Quick Stats</div>
          {[
            { label:"Attendance",       val:"91%",      icon:"✅", color:"var(--success)" },
            { label:"Homework Done",    val:"3 / 5",    icon:"📚", color:"var(--primary)" },
            { label:"Average Score",    val:"85%",      icon:"📊", color:"var(--accent)"  },
            { label:"Class Rank",       val:"#3 / 10",  icon:"🏆", color:"var(--warning)" },
          ].map((s) => (
            <div key={s.label} className="profile-field-row">
              <span className="profile-field-label">{s.icon} {s.label}</span>
              <span className="profile-field-value" style={{ color:s.color }}>{s.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;

