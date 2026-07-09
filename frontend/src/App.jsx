import { useState } from 'react'
import { Auth } from './components/Auth'
import { Books } from './components/Books'
import { Users } from './components/Users'
import { Loans } from './components/Loans'
import './App.css'

export function App() {
  const [authenticated, setAuthenticated] = useState(!!localStorage.getItem('jwtToken'))
  const [tab, setTab] = useState('books')

  const handleLogin = () => {
    setAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('jwtToken')
    localStorage.removeItem('username')
    setAuthenticated(false)
    setTab('books')
  }

  if (!authenticated) {
    return <Auth onLogin={handleLogin} />
  }

  return (
    <div style={styles.app}>
      <nav style={styles.nav}>
        <div style={styles.navTitle}>Library System</div>
        <div style={styles.navButtons}>
          <button
            onClick={() => setTab('books')}
            style={{
              ...styles.navButton,
              backgroundColor: tab === 'books' ? '#007bff' : 'transparent'
            }}
          >
            Livros
          </button>
          <button
            onClick={() => setTab('users')}
            style={{
              ...styles.navButton,
              backgroundColor: tab === 'users' ? '#007bff' : 'transparent'
            }}
          >
            Usuários
          </button>
          <button
            onClick={() => setTab('loans')}
            style={{
              ...styles.navButton,
              backgroundColor: tab === 'loans' ? '#007bff' : 'transparent'
            }}
          >
            Empréstimos
          </button>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Sair
          </button>
        </div>
      </nav>

      <div style={styles.content}>
        {tab === 'books' && <Books />}
        {tab === 'users' && <Users />}
        {tab === 'loans' && <Loans />}
      </div>
    </div>
  )
}

const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh'
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 20px',
    backgroundColor: '#333',
    color: 'white'
  },
  navTitle: {
    fontSize: '24px',
    fontWeight: 'bold'
  },
  navButtons: {
    display: 'flex',
    gap: '10px'
  },
  navButton: {
    padding: '8px 15px',
    border: 'none',
    borderRadius: '4px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '14px'
  },
  logoutBtn: {
    padding: '8px 15px',
    backgroundColor: '#dc3545',
    border: 'none',
    borderRadius: '4px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '14px'
  },
  content: {
    flex: 1,
    padding: '20px'
  }
}
