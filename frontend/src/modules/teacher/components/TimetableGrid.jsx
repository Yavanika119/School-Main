import { Fragment } from "react";
import TimetableCard from "./TimetableCard";

const DAYS = [
  { key: "MON", label: "MONDAY" },
  { key: "TUE", label: "TUESDAY" },
  { key: "WED", label: "WEDNESDAY" },
  { key: "THU", label: "THURSDAY" },
  { key: "FRI", label: "FRIDAY" },
  { key: "SAT", label: "SATURDAY" },
];

/* Coffee icon for breaks */
const BreakIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    style={{ opacity: 0.5 }}>
    <path d="M18 8h1a4 4 0 010 8h-1" />
    <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
    <line x1="6" y1="1" x2="6" y2="4" />
    <line x1="10" y1="1" x2="10" y2="4" />
    <line x1="14" y1="1" x2="14" y2="4" />
  </svg>
);

const EmptySlot = ({ onClick }) => (
  <div className="empty-slot" onClick={onClick}>
    <span className="empty-slot-plus">+</span>
    <span>ADD CLASS</span>
  </div>
);

const TimetableGrid = ({ data, timeSlots, onAddClick, activeView }) => (
  <div className="tt-grid-wrapper">
    <div className="tt-grid">

      {/* ── Header Row ── */}
      <div className="tt-grid-header-cell time-header">TIME</div>
      {DAYS.map((d) => (
        <div key={d.key} className="tt-grid-header-cell">{d.label}</div>
      ))}

      {/* ── Rows ── */}
      {timeSlots.map((slot) => {

        /* Break row — spans all columns */
        if (slot.type === "break") {
          return (
            <div key={slot.id} className="tt-break-cell">
              <BreakIcon />
              {slot.breakLabel || "BREAK"}
            </div>
          );
        }

        /* Normal class row */
        return (
          <Fragment key={slot.id}>
            <div className="tt-time-cell">{slot.label}</div>

            {DAYS.map((d) => {
              const entry = data.find(
                (e) => e.day === d.key && e.start === slot.start
              );
              return (
                <div key={d.key} className="tt-cell">
                  {entry ? (
                    <TimetableCard entry={entry} viewMode={activeView} />
                  ) : (
                    <EmptySlot onClick={() => onAddClick(d.key, slot)} />
                  )}
                </div>
              );
            })}
          </Fragment>
        );
      })}
    </div>
  </div>
);

export default TimetableGrid;