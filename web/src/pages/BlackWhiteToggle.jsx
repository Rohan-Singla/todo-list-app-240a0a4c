/**
 * Black & White toggle switch page.
 *
 * Auto-discovered by web/src/App.jsx via the `route` / `title` exports.
 * It renders a single accessible toggle switch whose track and knob are
 * always pure black and white, and flips the surrounding panel between
 * the two as you switch.
 */
import { useState } from 'react'

export const route = '/toggle'
export const title = 'Black & White'

const styles = {
  panel: (black) => ({
    minHeight: 260,
    padding: 24,
    borderRadius: 12,
    border: '2px solid ' + (black ? '#ffffff' : '#000000'),
    background: black ? '#000000' : '#ffffff',
    color: black ? '#ffffff' : '#000000',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    transition: 'background 0.2s ease, color 0.2s ease, border-color 0.2s ease',
  }),
  switch: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 12,
    padding: 0,
    border: 0,
    background: 'transparent',
    cursor: 'pointer',
  },
  track: (black) => ({
    position: 'relative',
    display: 'block',
    width: 56,
    height: 30,
    borderRadius: 999,
    background: black ? '#ffffff' : '#000000',
    border: '2px solid ' + (black ? '#ffffff' : '#000000'),
    transition: 'background 0.2s ease, border-color 0.2s ease',
  }),
  knob: (black) => ({
    position: 'absolute',
    top: 2,
    left: 2,
    width: 22,
    height: 22,
    borderRadius: '50%',
    background: black ? '#000000' : '#ffffff',
    transform: black ? 'translateX(0)' : 'translateX(26px)',
    transition: 'transform 0.2s ease, background 0.2s ease',
  }),
  label: {
    fontWeight: 700,
    letterSpacing: '0.02em',
  },
}

export default function BlackWhiteToggle() {
  const [black, setBlack] = useState(true)

  return (
    <div className="stack">
      <h1>Black &amp; White Toggle</h1>
      <p className="muted">Flip the switch to switch between black and white.</p>

      <div style={styles.panel(black)}>
        <button
          type="button"
          role="switch"
          aria-checked={black}
          aria-label="Toggle black and white"
          onClick={() => setBlack((prev) => !prev)}
          style={styles.switch}
        >
          <span style={styles.track(black)}>
            <span style={styles.knob(black)} />
          </span>
          <span style={styles.label}>{black ? 'Black' : 'White'}</span>
        </button>
      </div>
    </div>
  )
}
