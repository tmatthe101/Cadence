export default function Calendar({ onNavigate }) {
  const posts = {
    2: ['X'], 3: ['IG', 'IN'], 5: ['TT'], 9: ['IN', 'X'], 10: ['IG'],
    12: ['TH'], 16: ['X', 'IG', 'IN', 'TT'], 17: ['TT'], 19: ['IN'],
    23: ['IG', 'X'], 24: ['IN'], 25: ['TT', 'TH'], 26: ['X'], 30: ['IG'],
  }

  const today = 26
  const days = Array.from({ length: 30 }, (_, i) => i + 1)
  const startOffset = 0 // June 2026 starts on Monday

  return (
    <div className="screen">
      {/* Header */}
      <div className="dash-header">
        <div>
          <h1 className="compose-title">Calendar</h1>
          <p className="dash-sub">June 2026 · 24 scheduled across 5 channels</p>
        </div>
        <button className="new-post-btn" onClick={() => onNavigate('Compose')}>
          + Add post
        </button>
      </div>

      {/* Calendar card */}
      <div className="card">
        {/* Weekday headers */}
        <div className="cal-weekdays">
          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => (
            <div key={d} className="cal-weekday">{d}</div>
          ))}
        </div>

        {/* Day grid */}
        <div className="cal-grid">
          {/* Empty cells for offset */}
          {Array.from({ length: startOffset }).map((_, i) => (
            <div key={`empty-${i}`} className="cal-cell empty" />
          ))}

          {days.map(day => {
            const dayPosts = posts[day] || []
            const isToday = day === today
            const visible = dayPosts.slice(0, 2)
            const extra = dayPosts.length - 2

            return (
              <div key={day} className={`cal-cell ${isToday ? 'today' : ''}`}>
                <div className={`cal-day-num ${isToday ? 'today-num' : ''}`}>{day}</div>
                <div className="cal-pills">
                  {visible.map(ch => (
                    <div key={ch} className="cal-pill">{ch}</div>
                  ))}
                  {extra > 0 && (
                    <div className="cal-more">+{extra} more</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}