import { useState, useRef, useEffect } from "react";
import {
  mockConversations,
  mockMessages,
  mockNotifications,
} from "../../../services/mock/mockData";

const AVATAR_COLORS = ["#0B79E1","#5E78A2","#C98100","#16A34A","#8B5CF6"];

const Communication = () => {
  const [tab,     setTab]     = useState("chat");
  const [convs,   setConvs]   = useState(mockConversations);
  const [msgs,    setMsgs]    = useState(mockMessages);
  const [active,  setActive]  = useState(mockConversations[0]?.id || null);
  const [search,  setSearch]  = useState("");
  const [input,   setInput]   = useState("");
  const [notifs,  setNotifs]  = useState(mockNotifications);
  const bottomRef = useRef(null);

  /* scroll to bottom when active conv changes */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active, msgs]);

  const selectConv = (id) => {
    setActive(id);
    setConvs((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  };

  const sendMsg = () => {
    if (!input.trim() || !active) return;
    const newMsg = {
      id: `m-${Date.now()}`,
      from: "teacher",
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMsgs((prev) => ({
      ...prev,
      [active]: [...(prev[active] || []), newMsg],
    }));
    setConvs((prev) =>
      prev.map((c) =>
        c.id === active ? { ...c, lastMsg: input.trim(), time: newMsg.time } : c
      )
    );
    setInput("");
  };

  const markAllRead = () =>
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));

  const filtered = convs.filter(
    (c) =>
      c.parentName.toLowerCase().includes(search.toLowerCase()) ||
      c.studentName.toLowerCase().includes(search.toLowerCase())
  );

  const activeConv  = convs.find((c) => c.id === active);
  const activemsgs  = active ? msgs[active] || [] : [];
  const unreadCount = notifs.filter((n) => !n.read).length;

  return (
    <div>
      {/* Page header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Communication</h1>
          <p className="page-subtitle">Chat with parents and manage notifications.</p>
        </div>
        <div className="page-header-actions">
          <button
            className={`btn ${tab === "chat"   ? "btn-primary" : "btn-outlined"}`}
            onClick={() => setTab("chat")}
          >
            💬 Messages
          </button>
          <button
            className={`btn ${tab === "notif"  ? "btn-primary" : "btn-outlined"}`}
            onClick={() => setTab("notif")}
            style={{ position: "relative" }}
          >
            🔔 Notifications
            {unreadCount > 0 && (
              <span style={{
                position: "absolute", top: -6, right: -6,
                background: "var(--danger)", color: "#fff",
                fontSize: 10, fontWeight: 700,
                borderRadius: 10, padding: "1px 5px",
              }}>
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ── CHAT TAB ── */}
      {tab === "chat" && (
        <div className="chat-layout">
          {/* Sidebar — contact list */}
          <div className="chat-sidebar">
            <div className="chat-sidebar-header">
              <input
                className="chat-search-input"
                placeholder="Search parent / student…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="chat-list">
              {filtered.map((c, i) => (
                <div
                  key={c.id}
                  className={`chat-list-item ${active === c.id ? "active" : ""}`}
                  onClick={() => selectConv(c.id)}
                >
                  <div
                    className="avatar"
                    style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                  >
                    {c.avatar}
                  </div>
                  <div className="chat-item-info">
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span className="chat-item-name">{c.parentName}</span>
                      <span className="chat-item-time">{c.time}</span>
                    </div>
                    <div className="chat-item-student">re: {c.studentName}</div>
                    <div className="chat-item-last">{c.lastMsg}</div>
                  </div>
                  {c.unread > 0 && (
                    <span className="chat-unread-dot">{c.unread}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Chat window */}
          {activeConv ? (
            <div className="chat-window">
              <div className="chat-window-header">
                <div
                  className="avatar"
                  style={{ background: "var(--primary)" }}
                >
                  {activeConv.avatar}
                </div>
                <div>
                  <div className="chat-window-name">{activeConv.parentName}</div>
                  <div className="chat-window-student">
                    Parent of {activeConv.studentName}
                  </div>
                </div>
              </div>

              <div className="chat-messages">
                {activemsgs.map((m) => (
                  <div
                    key={m.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: m.from === "teacher" ? "flex-end" : "flex-start",
                    }}
                  >
                    <div className={`msg-bubble ${m.from}`}>{m.text}</div>
                    <div
                      className="msg-time"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {m.time}
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              <div className="chat-input-bar">
                <input
                  className="chat-input"
                  placeholder="Type a message…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMsg()}
                />
                <button
                  className="btn btn-primary"
                  onClick={sendMsg}
                  disabled={!input.trim()}
                >
                  Send
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, color: "var(--text-muted)" }}>
              Select a conversation to start chatting.
            </div>
          )}
        </div>
      )}

      {/* ── NOTIFICATIONS TAB ── */}
      {tab === "notif" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
              {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
            </span>
            {unreadCount > 0 && (
              <button className="btn btn-outlined btn-sm" onClick={markAllRead}>
                Mark all as read
              </button>
            )}
          </div>
          <div className="card" style={{ overflow: "hidden" }}>
            <div className="notif-panel">
              {notifs.map((n) => (
                <div
                  key={n.id}
                  className={`notif-item ${!n.read ? "unread" : ""}`}
                  onClick={() =>
                    setNotifs((prev) =>
                      prev.map((x) => (x.id === n.id ? { ...x, read: true } : x))
                    )
                  }
                >
                  <span className="notif-icon">{n.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div className="notif-text">{n.text}</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                    <span className="notif-time">{n.time}</span>
                    {!n.read && (
                      <span style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: "var(--primary)", display: "inline-block",
                      }} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Communication;

