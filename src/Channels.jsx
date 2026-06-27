export default function Channels() {
  const connected = [
    { name: 'X', handle: '@haulbros', healthy: true },
    { name: 'Instagram', handle: '@haulbros.junk', healthy: true },
    { name: 'LinkedIn', handle: 'Haul Bros Junk Removal', healthy: true },
    { name: 'TikTok', handle: '@haulbros', healthy: false, warning: 'token expires in 2 days' },
    { name: 'Threads', handle: '@haulbros', healthy: true },
  ]

  const available = [
    { name: 'YouTube', initials: 'YT' },
    { name: 'Pinterest', initials: 'PI' },
    { name: 'Bluesky', initials: 'BS' },
    { name: 'Mastodon', initials: 'MA' },
  ]

  return (
    <div className="screen">
      {/* Header */}
      <div className="dash-header">
        <div>
          <h1 className="compose-title">Channels</h1>
          <p className="dash-sub">Connect an account once — Cadence handles posting, formatting, and timing.</p>
        </div>
      </div>

      {/* Connected */}
      <div className="channels-section-label">Connected · 5</div>
      <div className="connected-list">
        {connected.map((ch, i) => (
          <div key={i} className="connected-row">
            <div className="ch-circle">{ch.name.slice(0, 2).toUpperCase()}</div>
            <div className="ch-info">
              <div className="ch-name">{ch.name}</div>
              <div className="ch-handle">
                {ch.handle}
                {ch.warning && <span className="ch-warning"> · {ch.warning}</span>}
              </div>
            </div>
            <div className={`ch-health ${ch.healthy ? 'green' : 'amber'}`}>
              {ch.healthy ? 'Healthy' : 'Reconnect soon'}
            </div>
            <button className={`ch-action-btn ${!ch.healthy ? 'accent' : ''}`}>
              {ch.healthy ? 'Disconnect' : 'Refresh'}
            </button>
          </div>
        ))}
      </div>

      {/* Available */}
      <div className="channels-section-label" style={{ marginTop: '32px' }}>Available to connect</div>
      <div className="available-grid">
        {available.map((ch, i) => (
          <div key={i} className="available-card">
            <div className="ch-circle large">{ch.initials}</div>
            <div className="ch-name">{ch.name}</div>
            <button className="connect-btn">Connect</button>
          </div>
        ))}
      </div>
    </div>
  )
}
