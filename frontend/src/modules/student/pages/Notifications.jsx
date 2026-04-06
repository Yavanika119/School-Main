import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const TYPE_TABS = [
  { key:"all",      label:"All"              },
  { key:"homework", label:"📚 Homework"       },
  { key:"marks",    label:"📊 Marks"          },
  { key:"announce", label:"📢 Announcements"  },
];

const TYPE_COLOR = {
  homework: { bg:"#FFFBEB" },
  marks:    { bg:"#EFF6FF" },
  announce: { bg:"#F5F3FF" },
};

/* ── Delete icon ──────────────────────────────────────────── */
const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);

/* ══════════════════════════════════════════════════════════
   NOTIFICATIONS PAGE
   ══════════════════════════════════════════════════════════ */
const StudentNotifications = () => {
  /* Shared state from StudentLayout so sidebar badge stays in sync */
  const { notifications: notifs, setNotifications: setNotifs } = useOutletContext();
  const [tab,        setTab]        = useState("all");
  const [markingAll, setMarkingAll] = useState(false);

  /* ── Toggle read / unread ── */
  const handleToggleRead = (id) => {
    setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, read: !n.read } : n));
  };

  /* ── Mark all as read ── */
  const handleMarkAllRead = () => {
    setMarkingAll(true);
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
    setTimeout(() => setMarkingAll(false), 400);
  };

  /* ── Delete notification ── */
  const handleDelete = (e, id) => {
    e.stopPropagation();
    setNotifs((prev) => prev.filter((n) => n.id !== id));
  };

  /* ── Derived values ── */
  const unreadCount = notifs.filter((n) => !n.read).length;
  const filtered    = tab === "all" ? notifs : notifs.filter((n) => n.type === tab);

  /* ── Render ── */
  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">Stay updated with homework alerts and announcements.</p>
        </div>
        <div className="page-header-actions">
          {unreadCount > 0 && (
            <button
              className="btn btn-outlined"
              onClick={handleMarkAllRead}
              disabled={markingAll}
            >
              {markingAll
                ? <><span className="btn-spinner" /> Marking…</>
                : "✓ Mark all as read"}
            </button>
          )}
        </div>
      </div>

      {/* Unread banner */}
      {unreadCount > 0 && (
            <div className="std-notif-unread-banner">
              <span>🔔</span>
              <span>
                You have <strong>{unreadCount}</strong> unread notification{unreadCount !== 1 ? "s" : ""}
              </span>
            </div>
      )}

      {/* Type tabs */}
          <div className="std-notif-tabs">
            {TYPE_TABS.map((t) => {
              const count = t.key === "all"
                ? notifs.length
                : notifs.filter((n) => n.type === t.key).length;
              return (
                <button
                  key={t.key}
                  className={`std-notif-tab${tab === t.key ? " active" : ""}`}
                  onClick={() => setTab(t.key)}
                >
                  {t.label}
                  <span className={`std-notif-tab-count${tab === t.key ? " active" : ""}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

      {/* Notification list */}
      <div className="card" style={{ overflow:"hidden" }}>
        {filtered.length === 0 ? (
          <div style={{ padding:48, textAlign:"center", color:"var(--text-muted)", fontSize:13 }}>
            <div style={{ fontSize:32, marginBottom:10 }}>🎉</div>
            No notifications in this category.
          </div>
        ) : (
          filtered.map((n) => {
                const tc = TYPE_COLOR[n.type] || { bg:"var(--bg)" };
                return (
                  <div
                    key={n.id}
                    className={`std-notif-item${!n.read ? " unread" : ""}`}
                    onClick={() => handleToggleRead(n.id)}
                    title={n.read ? "Click to mark as unread" : "Click to mark as read"}
                  >
                    {/* Icon box */}
                    <div className="std-notif-icon-box" style={{ background: tc.bg }}>
                      <span style={{ fontSize:18 }}>{n.icon}</span>
                    </div>

                    {/* Content */}
                    <div style={{ flex:1, minWidth:0 }}>
                      <div className="std-notif-title">{n.title}</div>
                      <div className="std-notif-text">{n.text}</div>
                    </div>

                    {/* Right: time + read indicator + delete */}
                    <div className="std-notif-actions">
                      <span className="std-notif-time">{n.time}</span>
                      <div className="std-notif-right-row">
                        {!n.read
                          ? <span className="std-notif-unread-dot" title="Unread" />
                          : <span className="std-notif-read-check" title="Read">✓</span>}
                        <button
                          className="std-notif-delete-btn"
                          onClick={(e) => handleDelete(e, n.id)}
                          title="Delete notification"
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                  </div>
                );
          })
        )}
      </div>
    </div>
  );
};

export default StudentNotifications;

