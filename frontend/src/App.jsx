import { useState } from 'react'
import InputBox from './components/InputBox'
import ResultCard from './components/ResultCard'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_URL = import.meta.env.VITE_API_URL || 'https://bajaj-srm-full-stack.onrender.com'

  const handleSubmit = async (edgesArray) => {
    setLoading(true)
    setError(null)
    setData(null)

    try {
      const res = await fetch(`${API_URL}/bfhl`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ data: edgesArray })
      })

      if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`)
      }

      const json = await res.json()
      setData(json)

    } catch (err) {
      setError(err.message || 'Failed to connect to the server. Is it running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>SRM Full Stack Engineering Challenge</h1>
        <p style={{color: '#94a3b8', marginTop: '0.5rem'}}>Process node hierarchies seamlessly.</p>
      </header>

      <InputBox onSubmit={handleSubmit} isLoading={loading} error={error} />
      
      {data && <ResultCard response={data} />}
    </div>
  )
}

export default App
