import { SUBJECT_COLORS } from "../../../services/mock/mockData";

/* Pin icon for room */
const PinIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/* User icon (for teacher/class label) */
const UserIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

/* Warning icon for conflict */
const WarnIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

/**
 * TimetableCard renders differently based on `viewMode`:
 *  - "Class View"   → subject / teacher / room
 *  - "Teacher View" → subject / className / room
 *  - "Room View"    → subject / teacher / className
 */
const TimetableCard = ({ entry, viewMode = "Class View" }) => {
  const { subject, teacher, room, className, hasConflict, conflictMsg } = entry;
  const colors = SUBJECT_COLORS[subject] || { border: "var(--secondary)", bg: "var(--bg)" };

  /* Determine secondary (line 2) and tertiary (line 3) info */
  let line2, line3, line3Icon;
  if (viewMode === "Teacher View") {
    line2      = className || "—";
    line3      = room;
    line3Icon  = <PinIcon />;
  } else if (viewMode === "Room View") {
    line2      = teacher;
    line3      = className || "—";
    line3Icon  = <UserIcon />;
  } else {
    // Class View (default)
    line2      = teacher;
    line3      = room;
    line3Icon  = <PinIcon />;
  }

  return (
    <div
      className="class-card"
      style={{ borderLeftColor: colors.border, background: colors.bg }}
      title={hasConflict ? conflictMsg : `${subject} · ${teacher} · ${room}`}
    >
      {/* Conflict badge */}
      {hasConflict && (
        <span className="class-card-conflict-badge">
          <WarnIcon /> {conflictMsg}
        </span>
      )}

      <div className="class-card-subject">{subject}</div>
      <div className="class-card-teacher">{line2}</div>
      <div className="class-card-room">
        {line3Icon}
        <span>{line3}</span>
      </div>
    </div>
  );
};

export default TimetableCard;