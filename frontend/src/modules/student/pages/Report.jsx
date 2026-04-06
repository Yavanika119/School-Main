import { useState } from "react";
import { mockStudentMarks, mockSubjectPerformance, mockCurrentStudent } from "../../../services/mock/mockData";

const gradeColor = (g) => {
  if (g.startsWith("A")) return { bg:"#D1FAE5", color:"#065F46" };
  if (g.startsWith("B")) return { bg:"#DBEAFE", color:"#1E40AF" };
  if (g.startsWith("C")) return { bg:"#FEF3C7", color:"#92400E" };
  return                         { bg:"#FEE2E2", color:"#991B1B" };
};

/* ── Printable Report Card (hidden on screen, visible on print) ── */
const PrintableReportCard = ({ student, marks, overallPct, classRank }) => (
  <div className="rc-print-root">
    {/* School header */}
    <div className="rc-school-header">
      <div className="rc-school-name">EduManage Academy</div>
      <div className="rc-school-sub">Academic Year 2023 – 2024</div>
      <div className="rc-doc-title">STUDENT REPORT CARD</div>
    </div>

    {/* Student info grid */}
    <div className="rc-info-grid">
      <div><span className="rc-info-key">Name</span><span className="rc-info-val">{student.name}</span></div>
      <div><span className="rc-info-key">Class</span><span className="rc-info-val">{student.className}</span></div>
      <div><span className="rc-info-key">Roll No.</span><span className="rc-info-val">{student.rollNumber}</span></div>
      <div><span className="rc-info-key">Date of Issue</span><span className="rc-info-val">{new Date().toLocaleDateString("en-IN", { day:"2-digit", month:"long", year:"numeric" })}</span></div>
      <div><span className="rc-info-key">Overall Score</span><span className="rc-info-val">{overallPct}%</span></div>
      <div><span className="rc-info-key">Class Rank</span><span className="rc-info-val">#{classRank}</span></div>
    </div>

    {/* Marks table */}
    <table className="rc-table">
      <thead>
        <tr>
          <th>Subject</th><th>Exam</th><th>Marks</th>
          <th>%</th><th>Grade</th><th>Class Avg</th><th>Rank</th>
        </tr>
      </thead>
      <tbody>
        {marks.map((m) => {
          const pct = Math.round((m.marks / m.maxMarks) * 100);
          return (
            <tr key={m.subject}>
              <td>{m.subject}</td>
              <td>{m.examName}</td>
              <td style={{ textAlign:"center" }}>{m.marks}/{m.maxMarks}</td>
              <td style={{ textAlign:"center" }}>{pct}%</td>
              <td style={{ textAlign:"center", fontWeight:700 }}>{m.grade}</td>
              <td style={{ textAlign:"center" }}>{m.classAvg}%</td>
              <td style={{ textAlign:"center" }}>#{m.rank}</td>
            </tr>
          );
        })}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={4} style={{ fontWeight:700 }}>Overall Performance</td>
          <td colSpan={3} style={{ textAlign:"center", fontWeight:700 }}>{overallPct}% — Rank #{classRank}</td>
        </tr>
      </tfoot>
    </table>

    {/* Remarks */}
    <div className="rc-remarks">
      <strong>Remarks:</strong>&nbsp;
      {overallPct >= 85
        ? "Excellent performance. Keep up the outstanding work!"
        : overallPct >= 70
        ? "Good performance. Continue working hard to improve further."
        : "Needs improvement. Please consult subject teachers for additional support."}
    </div>

    {/* Signatures */}
    <div className="rc-signatures">
      <div className="rc-sig-block"><div className="rc-sig-line" /><div>Class Teacher</div></div>
      <div className="rc-sig-block"><div className="rc-sig-line" /><div>Principal</div></div>
      <div className="rc-sig-block"><div className="rc-sig-line" /><div>Parent / Guardian</div></div>
    </div>
  </div>
);

const StudentReport = () => {
  const [tab,         setTab]         = useState("marks");
  const [downloading, setDownloading] = useState(false);

  const overallPct = Math.round(
    mockStudentMarks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) / mockStudentMarks.length
  );
  const bestSubject = [...mockStudentMarks].sort((a, b) => (b.marks / b.maxMarks) - (a.marks / a.maxMarks))[0];
  const weakSubject = [...mockStudentMarks].sort((a, b) => (a.marks / a.maxMarks) - (b.marks / b.maxMarks))[0];
  const classRank   = Math.min(...mockStudentMarks.map((m) => m.rank));

  /* ── PDF Download via window.print() ── */
  const handleDownload = async () => {
    setDownloading(true);
    /* Brief delay so React re-renders the button to "Preparing…" before the
       print dialog blocks the JS thread */
    await new Promise((r) => setTimeout(r, 300));
    document.documentElement.classList.add("report-card-printing");
    window.print();
    document.documentElement.classList.remove("report-card-printing");
    setDownloading(false);
  };

  return (
    <div>
      {/* ── Hidden print-only report card ── */}
      <PrintableReportCard
        student={mockCurrentStudent}
        marks={mockStudentMarks}
        overallPct={overallPct}
        classRank={classRank}
      />

      <div className="page-header">
        <div>
          <h1 className="page-title">My Reports</h1>
          <p className="page-subtitle">Academic performance for {mockCurrentStudent.className}.</p>
        </div>
        <div className="page-header-actions">
          <button
            className="btn btn-outlined"
            onClick={handleDownload}
            disabled={downloading}
          >
            {downloading
              ? <><span className="btn-spinner" /> Preparing PDF…</>
              : "⬇ Download Report Card"}
          </button>
        </div>
      </div>

      {/* Summary KPI cards */}
      <div className="std-report-header">
        {[
          { label:"Overall Score",  val:`${overallPct}%`,           icon:"📊", color:"var(--primary)"  },
          { label:"Class Rank",     val:`#${classRank} / 10`,        icon:"🏆", color:"var(--accent)"   },
          { label:"Best Subject",   val:bestSubject?.subject,         icon:"⭐", color:"var(--success)"  },
          { label:"Needs Focus",    val:weakSubject?.subject,         icon:"⚠️", color:"var(--danger)"   },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-left">
              <div className="stat-card-label">{s.label}</div>
              <div className="stat-card-kpi" style={{ fontSize:18 }}>{s.val}</div>
            </div>
            <div className="stat-card-icon" style={{ background:"var(--bg)", fontSize:22 }}>{s.icon}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="report-tabs-bar">
        {[["marks","📋 Marks & Grades"],["performance","📊 Subject Performance"]].map(([k,l]) => (
          <button key={k} className={`report-tab${tab===k?" active":""}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {/* ── Marks & Grades ── */}
      {tab === "marks" && (
        <div className="card" style={{ overflow:"hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th><th>Exam</th><th>Date</th>
                <th style={{textAlign:"center"}}>Marks</th>
                <th style={{textAlign:"center"}}>%</th>
                <th style={{textAlign:"center"}}>Grade</th>
                <th style={{textAlign:"center"}}>Class Avg</th>
                <th style={{textAlign:"center"}}>Rank</th>
              </tr>
            </thead>
            <tbody>
              {mockStudentMarks.map((m) => {
                const pct   = Math.round((m.marks / m.maxMarks) * 100);
                const gc    = gradeColor(m.grade);
                const diff  = Math.round(pct - m.classAvg);
                return (
                  <tr key={m.subject}>
                    <td style={{fontWeight:700}}>{m.subject}</td>
                    <td style={{color:"var(--text-muted)",fontSize:12}}>{m.examName}</td>
                    <td style={{color:"var(--text-muted)",fontSize:12}}>{m.date}</td>
                    <td style={{textAlign:"center",fontWeight:700}}>{m.marks}/{m.maxMarks}</td>
                    <td style={{textAlign:"center"}}>
                      <span style={{fontWeight:700, color: pct>=80?"var(--success)":pct>=60?"var(--warning)":"var(--danger)"}}>{pct}%</span>
                    </td>
                    <td style={{textAlign:"center"}}>
                      <span style={{...gc, padding:"2px 10px", borderRadius:12, fontSize:12, fontWeight:700}}>{m.grade}</span>
                    </td>
                    <td style={{textAlign:"center",color:"var(--text-muted)",fontSize:12}}>{m.classAvg}%</td>
                    <td style={{textAlign:"center"}}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                        <strong>#{m.rank}</strong>
                        <span style={{fontSize:11, color: diff>=0?"var(--success)":"var(--danger)", fontWeight:600}}>
                          {diff>=0?`+${diff}`:diff}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Subject Performance ── */}
      {tab === "performance" && (
        <div className="report-grid">
          <div className="card" style={{padding:20}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:16}}>Your Score vs Class Average</div>
            {mockStudentMarks.map((m) => {
              const myPct  = Math.round((m.marks / m.maxMarks) * 100);
              const avgPct = Math.round(m.classAvg);
              return (
                <div key={m.subject} style={{marginBottom:16}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:6}}>
                    <span style={{fontWeight:600}}>{m.subject}</span>
                    <span style={{color:"var(--text-muted)",fontSize:12}}>
                      You: <strong style={{color:"var(--primary)"}}>{myPct}%</strong>
                      &nbsp;| Class: {avgPct}%
                    </span>
                  </div>
                  {/* Your score bar */}
                  <div style={{position:"relative",height:10,background:"var(--border)",borderRadius:5,marginBottom:4,overflow:"hidden"}}>
                    <div style={{width:`${avgPct}%`,height:"100%",background:"var(--border-light)",borderRadius:5,position:"absolute"}} />
                    <div style={{width:`${myPct}%`,height:"100%",background:myPct>=avgPct?"var(--success)":"var(--danger)",borderRadius:5,position:"absolute",opacity:.85}} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card" style={{padding:20}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:16}}>Class Subject Averages</div>
            {mockSubjectPerformance.map((s) => (
              <div key={s.subject} className="perf-row">
                <span className="perf-subject" style={{fontSize:12}}>{s.subject}</span>
                <div className="perf-bar-wrap">
                  <div className="perf-bar-fill" style={{
                    width:`${s.average}%`,
                    background:s.average>=80?"var(--success)":s.average>=60?"var(--primary)":"var(--danger)"
                  }}/>
                </div>
                <span className="perf-value">{s.average}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentReport;
