import './App.css'

function App() {
  return (
    <main className="shell">
      <header className="hero">
        <p className="eyebrow">Crouton → Mealie</p>
        <h1>Crouton to Mealie Converter</h1>
        <p className="lede">
          Client-side migration helper: turn Crouton <code>.crumb</code> exports
          into Schema.org Recipe JSON-LD for Mealie (via Nextcloud Cookbook
          import). Drag-and-drop conversion is coming next; this page confirms
          the static app shell and hosting pipeline.
        </p>
      </header>
      <section className="panel" aria-label="Status">
        <p className="status">Placeholder UI · 100% static</p>
      </section>
    </main>
  )
}

export default App
