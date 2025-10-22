import React from 'react'

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f97316, #dc2626)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textAlign: 'center',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div>
        <h1 style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          🍕 TasteHub
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
          React Frontend is Working!
        </p>
        <div style={{ fontSize: '1.2rem' }}>
          <p>✅ Backend: http://localhost:5000</p>
          <p>✅ Frontend: http://localhost:3000</p>
          <p>✅ React is running perfectly!</p>
        </div>
        <button style={{
          marginTop: '2rem',
          background: 'white',
          color: '#f97316',
          padding: '0.75rem 1.5rem',
          borderRadius: '0.5rem',
          fontWeight: 'bold',
          border: 'none',
          cursor: 'pointer'
        }}>
          View Menu
        </button>
      </div>
    </div>
  )
}

export default App
