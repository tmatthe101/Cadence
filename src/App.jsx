import { useState } from 'react'
import './App.css'
import Dashboard from './Dashboard'
import Compose from './Compose'
import Calendar from './Calendar'
import Automations from './Automations'
import Channels from './Channels'

const THEMES = {
  carbon: {
    '--bg': '#121418',
    '--surface': '#1a1d23',
    '--surface-2': '#22262e',
    '--ink': '#eceef1',
    '--muted': '#868d99',
    '--border': '#2b3038',
    '--accent': '#b6f23f',
    '--accent-soft': 'rgba(182,242,63,.14)',
    '--accent-ink': '#121418',
    '--font-display': "'Space Grotesk', sans-serif",
    '--font-body': "'Space Grotesk', sans-serif",
  },
  slate: {
    '--bg': '#e9ebee',
    '--surface': '#fbfcfd',
    '--surface-2': '#e1e5ea',
    '--ink': '#171a1f',
    '--muted': '#79808a',
    '--border': '#d7dce2',
    '--accent': '#2f6bff',
    '--accent-soft': 'rgba(47,107,255,.14)',
    '--accent-ink': '#ffffff',
    '--font-display': "'Hanken Grotesk', sans-serif",
    '--font-body': "'Hanken Grotesk', sans-serif",
  },
  studio: {
    '--bg': '#f3efe8',
    '--surface': '#fbf9f4',
    '--surface-2': '#f0ebe1',
    '--ink': '#221d17',
    '--muted': '#8a8073',
    '--border': '#e4ddd0',
    '--accent': '#cd5f3c',
    '--accent-soft': 'rgba(205,95,60,.14)',
    '--accent-ink': '#fbf9f4',
    '--font-display': "'Newsreader', serif",
    '--font-body': "'Hanken Grotesk', sans-serif",
  },
  bloom: {
    '--bg': '#efe8e2',
    '--surface': '#fefcfa',
    '--surface-2': '#f3ece4',
    '--ink': '#2a2235',
    '--muted': '#8c8494',
    '--border': '#e6ddd4',
    '--accent': '#6c4cf0',
    '--accent-soft': 'rgba(108,76,240,.14)',
    '--accent-ink': '#fefcfa',
    '--font-display': "'Bricolage Grotesque', sans-serif",
    '--font-body': "'Hanken Grotesk', sans-serif",
  },
}
const NAV = ['Dashboard', 'Compose', 'Calendar', 'Automations', 'Channels']

export default function App() {
  const [screen, setScreen] = useState('Dashboard')
  const [theme, setTheme] = useState('carbon')

  const applyTheme = (name) => {
    const tokens = THEMES[name]
    Object.entries(tokens).forEach(([k, v]) => {
      document.documentElement.style.setProperty(k, v)
    })
    setTheme(name)
  }

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <div className="logo-diamond" />
          <span className="logo-text">Cadence</span>
        </div>

        <div className="search">
          <div className="search-dot" />
          <input placeholder="Search posts, drafts, channels" />
        </div>

        <div className="header-spacer" />

        <div className="theme-switcher">
          {['Slate', 'Studio', 'Carbon', 'Bloom'].map(t => (
            <button
              key={t}
              className={`theme-btn ${theme === t.toLowerCase() ? 'active' : ''}`}
              onClick={() => applyTheme(t.toLowerCase())}
            >
              {t}
            </button>
          ))}
        </div>

        <button className="new-post-btn" onClick={() => setScreen('Compose')}>
          + New post
        </button>

        <div className="avatar">HB</div>
      </header>

      {/* BODY */}
      <div className="body">
        {/* SIDEBAR */}
        <nav className="sidebar">
          <div className="sidebar-label">Workspace</div>

          {NAV.map(name => (
            <button
              key={name}
              className={`nav-btn ${screen === name ? 'active' : ''}`}
              onClick={() => setScreen(name)}
            >
              <div className="nav-dot" />
              {name}
            </button>
          ))}

          <div className="sidebar-spacer" />

          <div className="autopilot-card" onClick={() => setScreen('Automations')}>
            <div className="autopilot-top">
              <div className="pulse-dot" />
              <span className="autopilot-title">Autopilot on</span>
            </div>
            <div className="autopilot-sub">12 posts queued · ~9 days of runway</div>
          </div>
        </nav>

        {/* MAIN */}
        <main className="main">
          <div className="main-inner">
            <div className="screen">
{screen === 'Dashboard' && <Dashboard onNavigate={setScreen} />}
{screen === 'Compose' && <Compose />}
{screen === 'Calendar' && <Calendar onNavigate={setScreen} />}
{screen === 'Automations' && <Automations />}
{screen === 'Channels' && <Channels />}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}