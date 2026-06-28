import { useState } from 'react'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_KEY,
  dangerouslyAllowBrowser: true,
})

export default function Compose() {
  const [text, setText] = useState('')
  const [channels, setChannels] = useState({ X: true, Instagram: true, LinkedIn: false, TikTok: false, Threads: false })
  const [tone, setTone] = useState('punchy')
  const [scheduleMode, setScheduleMode] = useState('optimal')
  const [aiLoading, setAiLoading] = useState(false)

  const toggleChannel = (name) => {
    setChannels(prev => ({ ...prev, [name]: !prev[name] }))
  }

  const selectedChannels = Object.entries(channels)
    .filter(([, v]) => v)
    .map(([k]) => k)
    .join(', ')

  const draftWithAI = async () => {
    setAiLoading(true)
    try {
      const seed = text || 'a junk removal job where we cleared out a garage or estate for a happy customer'
      const prompt = `Write a single social media caption for a junk removal business called Haul Bros.
Channels: ${selectedChannels || 'general social media'}
Tone: ${tone === 'punchy' ? 'punchy, direct, and energetic' : 'warm, friendly, and personal'}
Context: ${seed}
Keep it under 280 characters. Return only the caption text, no quotes, no hashtags.`

      const message = await client.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 300,
        messages: [{ role: 'user', content: prompt }],
      })

      const caption = message.content[0].text.trim().replace(/^["']|["']$/g, '')
      setText(caption)
    } catch (err) {
      console.error('AI draft failed:', err)
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <div className="screen">
      {/* Header */}
      <div className="dash-header">
        <div>
          <h1 className="compose-title">Compose</h1>
          <p className="dash-sub">Write it once — Cadence adapts it for every channel you pick.</p>
        </div>
      </div>

      <div className="compose-columns">
        {/* Left editor */}
        <div className="card">
          <div className="compose-label">Posting to</div>
          <div className="channel-chips">
            {Object.keys(channels).map(name => (
              <button
                key={name}
                className={`channel-chip ${channels[name] ? 'selected' : ''}`}
                onClick={() => toggleChannel(name)}
              >
                <div className="chip-circle">{name.slice(0, 2).toUpperCase()}</div>
                {name}
              </button>
            ))}
          </div>

          <textarea
            className="compose-textarea"
            placeholder="Share an update, drop a link, or let Cadence draft it for you…"
            value={text}
            onChange={e => setText(e.target.value)}
          />

          <div className="toolbar">
            <div className="toolbar-left">
              <button
                className="ai-btn"
                onClick={draftWithAI}
                disabled={aiLoading}
                style={{ opacity: aiLoading ? 0.6 : 1, cursor: aiLoading ? 'wait' : 'pointer' }}
              >
                {aiLoading ? 'Drafting…' : '✦ Draft with AI'}
              </button>
              <button
                className={`tone-btn ${tone === 'punchy' ? 'selected' : ''}`}
                onClick={() => setTone('punchy')}
              >
                Punchy
              </button>
              <button
                className={`tone-btn ${tone === 'warm' ? 'selected' : ''}`}
                onClick={() => setTone('warm')}
              >
                Warm
              </button>
            </div>
            <div className="char-count">{text.length} / 280</div>
          </div>

          <div className="dropzone">
            <div className="dropzone-main">Drop image or video</div>
            <div className="dropzone-sub">PNG · JPG · MP4 — up to 200MB</div>
          </div>
        </div>

        {/* Right column */}
        <div className="compose-right">
          {/* Live preview */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: '14px' }}>Live preview</div>
            <div className="preview-post">
              <div className="preview-top">
                <div className="preview-avatar">HB</div>
                <div>
                  <div className="preview-name">Haul Bros</div>
                  <div className="preview-handle">@haulbros · now</div>
                </div>
              </div>
              <div className={`preview-text ${!text ? 'muted' : ''}`}>
                {text || 'Share an update, drop a link, or let Cadence draft it for you…'}
              </div>
              <div className="preview-media" />
              <div className="preview-actions">♡ 0 · ↺ 0 · ↗ share</div>
            </div>
          </div>

          {/* When to post */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: '14px' }}>When to post</div>
            <div className="schedule-tabs">
              {[
                { id: 'optimal', label: 'Optimal time' },
                { id: 'queue', label: 'Add to queue' },
                { id: 'custom', label: 'Pick date & time' },
              ].map(tab => (
                <button
                  key={tab.id}
                  className={`schedule-tab ${scheduleMode === tab.id ? 'active' : ''}`}
                  onClick={() => setScheduleMode(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="schedule-helper">
              {scheduleMode === 'optimal' && (
                <p>Cadence will pick the best slot for each channel today — likely around <strong>1:00 PM</strong>.</p>
              )}
              {scheduleMode === 'queue' && (
                <p>Drops into your queue and posts at the next open slot — <strong>Thu, 9:30 AM</strong>.</p>
              )}
              {scheduleMode === 'custom' && (
                <div className="custom-inputs">
                  <div className="faux-input">Jun 24, 2026</div>
                  <div className="faux-input">9:30 AM</div>
                </div>
              )}
            </div>

            <button className="schedule-btn">Schedule post</button>
          </div>
        </div>
      </div>
    </div>
  )
}
