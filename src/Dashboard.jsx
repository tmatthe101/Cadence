export default function Dashboard({ onNavigate }) {
  return (
    <div className="screen">
      {/* Header Row */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Good morning, Mike</h1>
          <p className="dash-sub">Friday, June 26 · 5 channels connected · everything on track</p>
        </div>
        <div className="queue-pill">
          <span className="status-dot green" />
          Queue healthy
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">Scheduled</div>
          <div className="stat-number">24</div>
          <div className="stat-sub">next 7 days</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Published</div>
          <div className="stat-number">18</div>
          <div className="stat-sub">this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Engagement</div>
          <div className="stat-number">4.8%</div>
          <div className="stat-sub green-text">↑ 0.6 vs last week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Queue runway</div>
          <div className="stat-number">9 days</div>
          <div className="stat-sub">at 5 posts / day</div>
        </div>
      </div>

      {/* Two column row */}
      <div className="dash-columns">
        {/* Up Next */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Up next</span>
            <button className="link-btn" onClick={() => onNavigate('Calendar')}>View calendar →</button>
          </div>
          <div className="post-list">
            {[
              { time: '9:30 AM', day: 'Today', text: 'Before & after: two-car garage packed to the ceiling, cleared out in 90 minutes. Swipe to see the floor again.', channels: ['IG', 'X'], status: 'Scheduled' },
              { time: '1:00 PM', day: 'Today', text: '3 things every homeowner should know before a big cleanout — what we haul, what we donate, and what it actually costs.', channels: ['IN'], status: 'Scheduled' },
              { time: '5:30 PM', day: 'Today', text: "POV: the truck's full, the driveway's empty, and the customer can't stop smiling.", channels: ['TT'], status: 'Queued' },
              { time: '8:00 AM', day: 'Tomorrow', text: 'Booking up fast for next week — same-day junk pickup still open Saturday. Grab a slot →', channels: ['X', 'TH'], status: 'Draft' },
            ].map((post, i) => (
              <div key={i} className="post-row">
                <div className="post-time">
                  <div className="time-main">{post.time}</div>
                  <div className="time-day">{post.day}</div>
                </div>
                <div className="post-body">
                  <div className="post-text">{post.text}</div>
                  <div className="post-tags">
                    {post.channels.map(c => <span key={c} className="channel-tag">{c}</span>)}
                  </div>
                </div>
                <div className={`status-badge ${post.status.toLowerCase()}`}>{post.status}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="dash-right">
          {/* Channels */}
          <div className="card">
            <div className="card-title" style={{marginBottom: '14px'}}>Channels</div>
            {[
              { name: 'X', handle: '@haulbros', healthy: true },
              { name: 'Instagram', handle: '@haulbros.junk', healthy: true },
              { name: 'LinkedIn', handle: 'Haul Bros Junk Removal', healthy: true },
              { name: 'TikTok', handle: '@haulbros', healthy: false },
              { name: 'Threads', handle: '@haulbros', healthy: true },
            ].map((ch, i) => (
              <div key={i} className="channel-row">
                <div className="channel-circle">{ch.name.slice(0, 2).toUpperCase()}</div>
                <div className="channel-info">
                  <div className="channel-name">{ch.name}</div>
                  <div className="channel-handle">{ch.handle}</div>
                </div>
                <div className={`status-dot ${ch.healthy ? 'green' : 'amber'}`} />
              </div>
            ))}
          </div>

          {/* This week */}
          <div className="card">
            <div className="card-title">This week</div>
            <div className="card-caption">posts published per day</div>
            <div className="bar-chart">
              {[
                { h: 42, accent: false },
                { h: 66, accent: false },
                { h: 54, accent: false },
                { h: 82, accent: true },
                { h: 50, accent: false },
                { h: 94, accent: true },
                { h: 36, accent: false },
              ].map((bar, i) => (
                <div key={i} className="bar-col">
                  <div className="bar" style={{ height: `${bar.h}%`, background: bar.accent ? 'var(--accent)' : 'var(--surface-2)' }} />
                  <div className="bar-label">{['M','T','W','T','F','S','S'][i]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}