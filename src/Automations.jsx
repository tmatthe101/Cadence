import { useState } from 'react'

export default function Automations() {
  const [rules, setRules] = useState({
    autopilot: true,
    optimal: true,
    recycle: true,
    autodraft: false,
    quiet: true,
  })

  const toggle = (key) => {
    setRules(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="screen">
      {/* Header */}
      <div className="dash-header">
        <div>
          <h1 className="compose-title">Automations</h1>
          <p className="dash-sub">Set the rules once. Cadence keeps your channels alive without you.</p>
        </div>
        <button
          className={`autopilot-toggle ${rules.autopilot ? 'on' : 'off'}`}
          onClick={() => toggle('autopilot')}
        >
          <div className={`toggle-knob ${rules.autopilot ? 'on' : ''}`} />
          {rules.autopilot ? 'Running — 5 posts/week' : 'Paused'}
        </button>
      </div>

      {/* Content queue card */}
      <div className="card" style={{ marginBottom: '18px' }}>
        <div className="queue-card-header">
          <div>
            <div className="card-title">Content queue</div>
            <div className="queue-sub">12 posts ready · auto-publishes at your 5 best slots per week</div>
          </div>
          <button className="manage-btn">Manage queue</button>
        </div>

        <div className="draft-grid">
          {[
            { channel: 'IG', text: 'Before & after: estate cleanout in Westfield — 3 truckloads gone by noon.' },
            { channel: 'IN', text: 'Where your junk actually goes — what we donate, recycle, and haul.' },
            { channel: 'X', text: '5 signs it\'s finally time to clear out the garage.' },
          ].map((draft, i) => (
            <div key={i} className="draft-card">
              <div className="draft-top">
                <span className="draft-label">DRAFT</span>
                <span className="channel-tag">{draft.channel}</span>
              </div>
              <div className="draft-text">{draft.text}</div>
            </div>
          ))}
          <div className="draft-card dashed">
            <div className="draft-more">+ 9 more queued</div>
          </div>
        </div>
      </div>

      {/* Rules list */}
      <div className="rules-list">
        {[
          { key: 'optimal', title: 'Optimal-time posting', desc: 'Cadence learns the best time to post on each channel and schedules around it.' },
          { key: 'recycle', title: 'Recycle top performers', desc: 'Automatically re-share any before/after that beats 4% engagement, 30 days later.' },
          { key: 'autodraft', title: 'Auto-draft from finished jobs', desc: 'Upload before & after photos and Cadence turns each job into a ready-to-review post.' },
          { key: 'quiet', title: 'Quiet hours', desc: 'Never publish between 10pm and 7am in your local timezone.' },
        ].map(rule => (
          <div key={rule.key} className="rule-row">
            <div className="rule-info">
              <div className="rule-title">{rule.title}</div>
              <div className="rule-desc">{rule.desc}</div>
            </div>
            <button
              className={`toggle-switch ${rules[rule.key] ? 'on' : ''}`}
              onClick={() => toggle(rule.key)}
            >
              <div className="toggle-knob" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
