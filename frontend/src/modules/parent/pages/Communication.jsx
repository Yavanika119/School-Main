import { useState } from "react";
import {
  mockParentConversations,
  mockParentMessages,
  mockSupportTickets,
} from "../../../services/mock/mockData";

/* ── Chat tab ────────────────────────────────────────────── */
const AVATAR_COLORS = ["#0B79E1","#8B5CF6","#10B981","#EF4444","#C98100"];

const ChatTab = () => {
  /* Track conversations in state so we can clear unread badges */
  const [convos,   setConvos]   = useState(mockParentConversations);
  const [selected, setSelected] = useState(mockParentConversations[0].id);
  const [msgs,     setMsgs]     = useState(mockParentMessages);
  const [input,    setInput]    = useState("");
  const [search,   setSearch]   = useState("");

  /* Select conversation and clear its unread badge */
  const handleSelect = (id) => {
    setSelected(id);
    setConvos((prev) => prev.map((c) => c.id === id ? { ...c, unread: 0 } : c));
  };

  const conv   = convos.find((c) => c.id === selected);
  const thread = msgs[selected] || [];

  const sendMsg = () => {
    if (!input.trim()) return;
    const newMsg = { id: `m${Date.now()}`, from: "parent", text: input.trim(), time: "Just now" };
    setMsgs((prev) => ({ ...prev, [selected]: [...(prev[selected] || []), newMsg] }));
    setInput("");
  };

  const filtered = convos.filter((c) =>
    c.teacherName.toLowerCase().includes(search.toLowerCase()) ||
    c.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="chat-layout">
      {/* Sidebar */}
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <input className="chat-search-input" placeholder="Search teachers…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="chat-list">
          {filtered.map((c, i) => (
            <div key={c.id} className={`chat-list-item${selected === c.id ? " active" : ""}`} onClick={() => handleSelect(c.id)}>
              <div className="avatar" style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}>{c.avatar}</div>
              <div className="chat-item-info">
                <div className="chat-item-name">{c.teacherName}</div>
                <div className="chat-item-student" style={{ color: "var(--primary)", fontWeight: 600, fontSize: 11 }}>{c.subject}</div>
                <div className="chat-item-last">{c.lastMsg}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                <div className="chat-item-time">{c.time}</div>
                {c.unread > 0 && <span className="chat-unread-dot">{c.unread}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat window */}
      <div className="chat-window">
        <div className="chat-window-header">
          <div className="avatar avatar-lg" style={{ background: AVATAR_COLORS[filtered.indexOf(conv) % AVATAR_COLORS.length] }}>{conv?.avatar}</div>
          <div>
            <div className="chat-window-name">{conv?.teacherName}</div>
            <div className="chat-window-student">{conv?.subject} Teacher</div>
          </div>
        </div>

        <div className="chat-messages">
          {thread.map((m) => {
            /* Parent = "me" → RIGHT side (blue). Teacher = "other" → LEFT side (plain) */
            const isMe = m.from === "parent";
            return (
              <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start" }}>
                <div className={`msg-bubble ${isMe ? "teacher" : "parent"}`}>{m.text}</div>
                <span className="msg-time" style={{ alignSelf: isMe ? "flex-end" : "flex-start", fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>{m.time}</span>
              </div>
            );
          })}
        </div>

        <div className="chat-input-bar">
          <input className="chat-input" placeholder="Type a message…" value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMsg()} />
          <button className="btn btn-primary" onClick={sendMsg}>Send</button>
        </div>
      </div>
    </div>
  );
};

/* ── Tickets tab ─────────────────────────────────────────── */
const CATEGORIES = ["General","Finance","Transport","Attendance","Academics","Other"];

/* Status timeline steps */
const TIMELINE_STEPS = [
  { key:"open",        label:"Opened",     icon:"📋" },
  { key:"in-progress", label:"In Progress", icon:"🔄" },
  { key:"resolved",    label:"Resolved",    icon:"✅" },
];

const STATUS_ORDER = { "open":0, "in-progress":1, "resolved":2 };

/* Priority colours */
const PRIORITY_COLOR = { high:"var(--danger)", medium:"var(--warning)", low:"var(--success)" };
const PRIORITY_BG    = { high:"#FEE2E2",        medium:"#FEF9C3",        low:"#D1FAE5"        };

/* Close icon */
const CloseIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const TicketsTab = () => {
  const [tickets,  setTickets]  = useState(mockSupportTickets);
  const [showForm, setShowForm] = useState(false);
  const [form,     setForm]     = useState({ title: "", category: "General", description: "" });
  const [detailTkt, setDetailTkt] = useState(null);   // ticket being viewed in modal

  const submit = () => {
    if (!form.title.trim() || !form.description.trim()) return;
    const newTkt = {
      id: `tkt-${Date.now()}`,
      title: form.title,
      category: form.category,
      status: "open",
      priority: "medium",
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
      description: form.description,
      response: "",
    };
    setTickets((prev) => [newTkt, ...prev]);
    setForm({ title: "", category: "General", description: "" });
    setShowForm(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Support Tickets</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Raise issues or requests to the school administration.</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? "✕ Cancel" : "+ Raise Ticket"}
        </button>
      </div>

      {/* New ticket form */}
      {showForm && (
        <div className="card" style={{ padding: "20px 24px", marginBottom: 20, borderLeft: "4px solid var(--primary)" }}>
          <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 14 }}>📋 New Support Ticket</div>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input className="form-control" placeholder="Brief title of your issue"
              value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea className="form-control" rows={3} placeholder="Describe your issue in detail…"
              value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <button className="btn btn-outlined" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={submit}>Submit Ticket</button>
          </div>
        </div>
      )}

      {/* Ticket list */}
      {tickets.map((t) => (
        <div key={t.id} className="par-ticket-card">
          <div className="par-ticket-top">
            <div style={{ flex: 1 }}>
              <div className="par-ticket-title">{t.title}</div>
              <div className="par-ticket-meta">
                <span style={{ background: "var(--border-light)", padding: "1px 8px", borderRadius: 10, fontSize: 11, fontWeight: 600 }}>{t.category}</span>
                {" · "}Created: {t.createdAt}{" · "}Updated: {t.updatedAt}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              <span className={`par-ticket-status ${t.status}`}>{t.status.replace("-", " ")}</span>
              <span style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "capitalize" }}>Priority: {t.priority}</span>
            </div>
          </div>
          <div className="par-ticket-desc">{t.description}</div>
          {t.response && (
            <div className="par-ticket-response">
              <strong>🏫 School Response:</strong> {t.response}
            </div>
          )}
          {!t.response && t.status === "open" && (
            <div style={{ fontSize: 12, color: "var(--text-muted)", fontStyle: "italic", marginTop: 8 }}>
              ⏳ Awaiting response from administration…
            </div>
          )}
          <div style={{ marginTop: 10, textAlign: "right" }}>
            <button className="btn btn-primary btn-sm" onClick={() => setDetailTkt(t)}>
              🔍 Details
            </button>
          </div>
        </div>
      ))}

      {/* ══ Ticket Details Modal ══ */}
      {detailTkt && (() => {
        const t       = detailTkt;
        const stepIdx = STATUS_ORDER[t.status] ?? 0;
        const priCol  = PRIORITY_COLOR[t.priority] || "var(--text-muted)";
        const priBg   = PRIORITY_BG[t.priority]   || "#F3F4F6";
        return (
          <div className="modal-overlay" onClick={() => setDetailTkt(null)}>
            <div className="modal-box tkt-detail-modal" onClick={(e) => e.stopPropagation()}>

              {/* Header */}
              <div className="modal-header">
                <div style={{ flex:1, minWidth:0 }}>
                  <div className="modal-title" style={{ fontSize:15 }}>{t.title}</div>
                  <div className="modal-subtitle">Ticket ID: {t.id}</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span className={`par-ticket-status ${t.status}`}>{t.status.replace("-"," ")}</span>
                  <button className="modal-close" onClick={() => setDetailTkt(null)}><CloseIcon /></button>
                </div>
              </div>

              <div className="modal-body">

                {/* ── Status Timeline ── */}
                <div className="tkt-timeline">
                  {TIMELINE_STEPS.map((step, i) => {
                    const done    = i <= stepIdx;
                    const current = i === stepIdx;
                    return (
                      <div key={step.key} className="tkt-timeline-step">
                        <div className={`tkt-tl-dot${done ? " done" : ""}${current ? " current" : ""}`}>
                          {done ? step.icon : i + 1}
                        </div>
                        <div className={`tkt-tl-label${current ? " current" : ""}${done && !current ? " done" : ""}`}>
                          {step.label}
                        </div>
                        {i < TIMELINE_STEPS.length - 1 && (
                          <div className={`tkt-tl-line${i < stepIdx ? " done" : ""}`} />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* ── Info grid ── */}
                <div className="tkt-info-grid">
                  <div className="tkt-info-cell">
                    <div className="tkt-info-label">Category</div>
                    <div className="tkt-info-value">
                      <span style={{ background:"var(--border-light)", padding:"2px 10px", borderRadius:10, fontWeight:700, fontSize:12 }}>
                        {t.category}
                      </span>
                    </div>
                  </div>
                  <div className="tkt-info-cell">
                    <div className="tkt-info-label">Priority</div>
                    <div className="tkt-info-value">
                      <span style={{ background:priBg, color:priCol, padding:"2px 10px", borderRadius:10, fontWeight:700, fontSize:12, textTransform:"capitalize" }}>
                        {t.priority}
                      </span>
                    </div>
                  </div>
                  <div className="tkt-info-cell">
                    <div className="tkt-info-label">Created</div>
                    <div className="tkt-info-value">{t.createdAt}</div>
                  </div>
                  <div className="tkt-info-cell">
                    <div className="tkt-info-label">Last Updated</div>
                    <div className="tkt-info-value">{t.updatedAt}</div>
                  </div>
                </div>

                {/* ── Description ── */}
                <div className="tkt-section">
                  <div className="tkt-section-title">📝 Description</div>
                  <div className="tkt-section-body">{t.description}</div>
                </div>

                {/* ── School Response ── */}
                <div className="tkt-section" style={{ marginBottom:0 }}>
                  <div className="tkt-section-title">🏫 School Response</div>
                  {t.response ? (
                    <div className="tkt-response-box">{t.response}</div>
                  ) : (
                    <div className="tkt-awaiting-box">
                      ⏳ <strong>Awaiting response</strong> — The administration has received your ticket and will respond shortly.
                    </div>
                  )}
                </div>

                {/* ── Resolved banner ── */}
                {t.status === "resolved" && (
                  <div className="tkt-resolved-banner">
                    ✅ <strong>This ticket has been resolved.</strong> If your issue persists, please raise a new support ticket.
                  </div>
                )}

                {/* ── In-progress notice ── */}
                {t.status === "in-progress" && (
                  <div className="tkt-inprogress-banner">
                    🔄 <strong>Your ticket is being processed.</strong> The administration is working on your request.
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button className="btn btn-outlined" onClick={() => setDetailTkt(null)}>Close</button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

/* ── Main component ──────────────────────────────────────── */
const ParentCommunication = () => {
  const [tab, setTab] = useState("chat");
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Communication</h1>
          <p className="page-subtitle">Chat with teachers or raise support tickets to the school.</p>
        </div>
      </div>
      <div className="par-comm-tabs">
        <button className={`par-comm-tab${tab === "chat" ? " active" : ""}`} onClick={() => setTab("chat")}>💬 Chat with Teachers</button>
        <button className={`par-comm-tab${tab === "tickets" ? " active" : ""}`} onClick={() => setTab("tickets")}>🎫 Support Tickets</button>
      </div>
      {tab === "chat" ? <ChatTab /> : <TicketsTab />}
    </div>
  );
};

export default ParentCommunication;

