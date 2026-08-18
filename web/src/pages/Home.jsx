export const route = '/'
export const title = 'Home'

export default function Home() {
  return (
    <div className="stack">
      <section style={{ padding: '40px 0 8px' }}>
        <h1>Welcome</h1>
        <p className="muted" style={{ maxWidth: 560, fontSize: 17 }}>
          A simple todo list that helps you stay on top of what matters. Add tasks,
          check them off, and clear them away — no sign-up needed.
        </p>
        <a
          href="#/todos"
          style={{
            display: 'inline-block',
            marginTop: 20,
            padding: '10px 18px',
            borderRadius: 7,
            background: 'var(--accent)',
            color: '#06101f',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Open the todo list
        </a>
      </section>

      <section>
        <h2>Everything you need</h2>
        <div className="grid">
          <div className="card">
            <h3>Add tasks</h3>
            <p className="muted">Capture a task in seconds and keep moving.</p>
          </div>
          <div className="card">
            <h3>Check them off</h3>
            <p className="muted">Mark tasks complete as you finish them.</p>
          </div>
          <div className="card">
            <h3>Clear the clutter</h3>
            <p className="muted">Delete tasks you no longer need.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
