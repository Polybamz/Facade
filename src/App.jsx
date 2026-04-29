import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app-shell">
      <h1>Facade React App</h1>
      <p>Welcome to your new React application.</p>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Count is {count}
        </button>
      </div>
    </main>
  )
}

export default App
