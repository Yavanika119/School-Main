import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

/* ── SVG icon ─────────────────────────────────────────────── */
const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/* ── Close-on-outside-click hook ──────────────────────────── */
const useClickOutside = (ref, onClose) => {
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, onClose]);
};

/* ── Group labels for search results ──────────────────────── */
const GROUP_LABELS = {
  homework: "📚 Homework",
  marks:    "📊 Marks & Results",
  schedule: "📅 Today's Schedule",
  page:     "🔗 Quick Links",
};

/* ══════════════════════════════════════════════════════════
   SEARCH RESULTS DROPDOWN
   ══════════════════════════════════════════════════════════ */
const SearchDropdown = ({ results, query, onSelect }) => {
  if (!query || query.length < 2) return null;

  /* Group by type preserving insertion order */
  const groups = results.reduce((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {});

  return (
    <div className="navbar-search-dropdown">
      {results.length === 0 ? (
        <div className="navbar-search-empty">
          No results for &ldquo;{query}&rdquo;
        </div>
      ) : (
        Object.entries(groups).map(([type, items]) => (
          <div key={type}>
            <div className="navbar-search-group">{GROUP_LABELS[type] || type}</div>
            {items.map((item, i) => (
              <button key={i} className="navbar-search-item" onClick={() => onSelect(item)}>
                <span className="navbar-search-item-icon">{item.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="navbar-search-item-label">{item.label}</div>
                  {item.subtitle && (
                    <div className="navbar-search-item-sub">{item.subtitle}</div>
                  )}
                </div>
                <Icon d="M9 18l6-6-6-6" size={11} />
              </button>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   NOTIFICATION BELL DROPDOWN
   ══════════════════════════════════════════════════════════ */
const NotifDropdown = ({ notifications, onRead, onViewAll }) => {
  const preview   = notifications.slice(0, 5);
  const unread    = notifications.filter((n) => !n.read).length;

  return (
    <div className="navbar-notif-dropdown">
      {/* Header */}
      <div className="navbar-notif-header">
        <span className="navbar-notif-heading">Notifications</span>
        {unread > 0 && <span className="navbar-notif-count-badge">{unread} new</span>}
      </div>

      {/* List */}
      <div className="navbar-notif-list">
        {preview.length === 0 ? (
          <div className="navbar-notif-empty">You&apos;re all caught up! 🎉</div>
        ) : (
          preview.map((n) => (
            <div
              key={n.id}
              className={`navbar-notif-item${!n.read ? " unread" : ""}`}
              onClick={() => onRead?.(n.id)}
            >
              <span className="navbar-notif-item-icon">{n.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="navbar-notif-item-title">{n.title}</div>
                <div className="navbar-notif-item-text">
                  {n.text.length > 58 ? n.text.slice(0, 58) + "…" : n.text}
                </div>
              </div>
              <div className="navbar-notif-item-meta">
                <span className="navbar-notif-item-time">{n.time}</span>
                {!n.read && <span className="navbar-notif-dot" />}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {onViewAll && (
        <button className="navbar-notif-footer-btn" onClick={onViewAll}>
          View all notifications →
        </button>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   NAVBAR — MAIN COMPONENT
   New optional props (all default to safe empty values so the
   Teacher/Parent/Coordinator layouts keep working unchanged):
     searchItems     — array of { type, label, subtitle, icon, href }
     onCalendarClick — () => void
     notifications   — notification object array
     onNotifRead     — (id: string) => void
     onViewAllNotifs — () => void
   ══════════════════════════════════════════════════════════ */
const DEFAULT_USER = { name: "Dr. Smith", role: "Teacher", initials: "DS" };

const Navbar = ({
  user,
  notifCount     = 0,
  searchItems    = [],
  onCalendarClick,
  notifications  = [],
  onNotifRead,
  onViewAllNotifs,
}) => {
  const [query,      setQuery]      = useState("");
  const [showNotif,  setShowNotif]  = useState(false);

  const navigate    = useNavigate();
  const searchRef   = useRef(null);
  const notifRef    = useRef(null);
  const u           = user || DEFAULT_USER;

  /* Close dropdowns on outside click */
  useClickOutside(searchRef, useCallback(() => setQuery(""), []));
  useClickOutside(notifRef,  useCallback(() => setShowNotif(false), []));

  /* Close search on ESC */
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") { setQuery(""); setShowNotif(false); } };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  /* Filter search items (min 2 chars, max 10 results) */
  const searchResults = query.length >= 2
    ? searchItems
        .filter((item) =>
          item.label?.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle?.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 10)
    : [];

  const handleSelect = (item) => {
    if (item.href) navigate(item.href);
    setQuery("");
  };

  const handleBellClick = () => setShowNotif((prev) => !prev);

  const handleNotifRead = (id) => {
    onNotifRead?.(id);
  };

  const handleViewAll = () => {
    setShowNotif(false);
    onViewAllNotifs?.();
  };

  /* Derive unread count from live notifications prop or fallback to notifCount */
  const liveUnread = notifications.filter((n) => !n.read).length;
  const badgeCount = notifications.length > 0 ? liveUnread : notifCount;

  return (
    <header className="navbar">

      {/* ── Search bar ── */}
      <div className="navbar-search" ref={searchRef}>
        <span className="navbar-search-icon">
          <Icon d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" size={15} />
        </span>
        <input
          type="text"
          placeholder="Search classes, homework, marks…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button className="navbar-search-clear" onClick={() => setQuery("")}
            aria-label="Clear search">×</button>
        )}
        <SearchDropdown results={searchResults} query={query} onSelect={handleSelect} />
      </div>

      <div className="navbar-actions">

        {/* ── Calendar ── */}
        <button
          className="navbar-icon-btn"
          title="Open Timetable / Calendar"
          onClick={() => onCalendarClick ? onCalendarClick() : undefined}
        >
          <Icon d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" size={16} />
        </button>

        {/* ── Bell + Notification Dropdown ── */}
        <div ref={notifRef} style={{ position: "relative" }}>
          <button
            className={`navbar-icon-btn${showNotif ? " active" : ""}`}
            title="Notifications"
            onClick={handleBellClick}
            style={{ position: "relative" }}
          >
            <Icon d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" size={16} />
            {badgeCount > 0 && (
              <span className="navbar-notif-badge-dot" />
            )}
          </button>

          {showNotif && (
            <NotifDropdown
              notifications={notifications}
              onRead={handleNotifRead}
              onViewAll={onViewAllNotifs ? handleViewAll : undefined}
            />
          )}
        </div>

        <div className="navbar-divider" />

        {/* ── User ── */}
        <div className="navbar-user">
          <div className="navbar-user-info">
            <div className="navbar-user-name">{u.name}</div>
            <div className="navbar-user-role">{u.role}</div>
          </div>
          <div className="navbar-avatar">{u.initials}</div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;