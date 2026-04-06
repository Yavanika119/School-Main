import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const TYPE_TABS = [
  { key: "all",      label: "All"           },
  { key: "alert",    label: "⚠️ Alerts"     },
  { key: "event",    label: "📅 Events"     },
  { key: "marks",    label: "📊 Marks"      },
  { key: "fee",      label: "💰 Fee"        },
  { key: "homework", label: "📚 Homework"   },
  { key: "school",   label: "📢 School"     },
];

const TYPE_COLOR = {
  alert:    { bg: "#FEF2F2", icon: "#DC2626" },
  event:    { bg: "#F0FDF4", icon: "#16A34A" },
  marks:    { bg: "#EFF6FF", icon: "#3B82F6" },
  fee:      { bg: "#FFFBEB", icon: "#D97706" },
  homework: { bg: "#F5F3FF", icon: "#7C3AED" },
  school:   { bg: "#EEF2F8", icon: "#5E78A2" },
};

const ParentNotifications = () => {
  /* Use shared layout state so the sidebar badge stays in sync */
  const { notifications: notifs, setNotifications: setNotifs } = useOutletContext();
  const [tab, setTab] = useState("all");

  const unreadCount = notifs.filter((n) => !n.read).length;

  const markRead    = (id) => setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  const markAllRead = ()   => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  const deleteNotif = (id) => setNotifs((prev) => prev.filter((n) => n.id !== id));

  const filtered = tab === "all" ? notifs : notifs.filter((n) => n.type === tab);

  const countFor = (key) => key === "all" ? notifs.length : notifs.filter((n) => n.type === key).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">School updates, alerts, events and announcements.</p>
        </div>
        {unreadCount > 0 && (
          <div className="page-header-actions">
            <button className="btn btn-outlined" onClick={markAllRead}>✓ Mark all as read</button>
          </div>
        )}
      </div>

      {/* Unread banner */}
      {unreadCount > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", marginBottom: 16,
          background: "var(--primary-light)", borderRadius: 10, border: "1px solid #BFDBFE" }}>
          <span style={{ fontSize: 18 }}>🔔</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--primary)" }}>
            You have {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </span>
        </div>
      )}

      {/* Filter tabs */}
      <div className="par-notif-tabs">
        {TYPE_TABS.map((t) => (
          <button key={t.key} className={`par-notif-tab${tab === t.key ? " active" : ""}`} onClick={() => setTab(t.key)}>
            {t.label}
            <span style={{ marginLeft: 6, fontSize: 11, fontWeight: 700,
              background: tab === t.key ? "rgba(255,255,255,.3)" : "var(--border-light)",
              borderRadius: 10, padding: "1px 6px" }}>
              {countFor(t.key)}
            </span>
          </button>
        ))}
      </div>

      {/* Notification list */}
      <div className="card" style={{ overflow: "hidden" }}>
        {filtered.length === 0 ? (
          <div className="par-notif-empty">
            <div style={{ fontSize: 36, marginBottom: 10 }}>🔔</div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text)", marginBottom: 4 }}>
              {notifs.length === 0 ? "No notifications" : "Nothing in this category"}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
              {notifs.length === 0 ? "You're all caught up! Check back later." : "Try selecting a different filter tab."}
            </div>
          </div>
        ) : (
          filtered.map((n) => {
            const tc = TYPE_COLOR[n.type] || { bg: "var(--bg)", icon: "var(--text-muted)" };
            return (
              <div key={n.id}
                className={`par-notif-item${!n.read ? " unread" : ""}`}
                onClick={() => markRead(n.id)}
              >
                <div className="par-notif-icon-box" style={{ background: tc.bg }}>
                  <span style={{ fontSize: 18 }}>{n.icon}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="par-notif-title">{n.title}</div>
                  <div className="par-notif-text">{n.text}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
                  <span className="par-notif-time">{n.time}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {!n.read && <span className="par-notif-unread-dot" />}
                    <button
                      className="par-notif-delete"
                      title="Delete notification"
                      onClick={(e) => { e.stopPropagation(); deleteNotif(n.id); }}
                    >✕</button>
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

export default ParentNotifications;

