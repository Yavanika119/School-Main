const VIEWS = ["Class View", "Teacher View", "Room View"];

const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const TimetableFilters = ({
  activeView,  setActiveView,
  classId,     setClassId,
  buildingId,  setBuildingId,
  teacherId,   setTeacherId,
  roomId,      setRoomId,
  classes,     buildings,
  teachers,    rooms,
}) => (
  <div>
    {/* ── View Tabs ── */}
    <div className="tt-view-tabs">
      {VIEWS.map((v) => (
        <button
          key={v}
          className={`tt-tab${activeView === v ? " active" : ""}`}
          onClick={() => setActiveView(v)}
        >
          {v}
        </button>
      ))}
    </div>

    {/* ── Filter Bar — contents depend on active view ── */}
    <div className="tt-filter-bar">

      {/* CLASS VIEW: class + building dropdowns */}
      {activeView === "Class View" && (
        <>
          <div className="tt-filter-select-wrap">
            <select
              className="tt-filter-select"
              value={classId}
              onChange={(e) => setClassId(e.target.value)}
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
            <ChevronIcon />
          </div>
          <div className="tt-filter-select-wrap">
            <select
              className="tt-filter-select"
              value={buildingId}
              onChange={(e) => setBuildingId(e.target.value)}
            >
              <option value="all">All Buildings</option>
              {buildings.map((b) => (
                <option key={b.id} value={b.id}>{b.label}</option>
              ))}
            </select>
            <ChevronIcon />
          </div>
        </>
      )}

      {/* TEACHER VIEW: teacher dropdown */}
      {activeView === "Teacher View" && (
        <div className="tt-filter-select-wrap">
          <select
            className="tt-filter-select"
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
          >
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
          <ChevronIcon />
        </div>
      )}

      {/* ROOM VIEW: room dropdown */}
      {activeView === "Room View" && (
        <div className="tt-filter-select-wrap">
          <select
            className="tt-filter-select"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          >
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
          <ChevronIcon />
        </div>
      )}

    </div>
  </div>
);

export default TimetableFilters;