import { useState, useEffect } from 'react'
import { userService } from '../services/api'

export function Users() {
  const [users, setUsers] = useState([])
  const [newUser, setNewUser] = useState({ username: '', email: '', password: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      setLoading(true)
      const res = await userService.list()
      setUsers(res.data)
    } catch (err) {
      setError('Erro ao carregar usuários')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await userService.create({
        ...newUser,
        roles: ['ROLE_USER']
      })
      setNewUser({ username: '', email: '', password: '' })
      loadUsers()
    } catch (err) {
      setError('Erro ao criar usuário')
    }
  }

  const handleDelete = async (id) => {
    try {
      await userService.delete(id)
      loadUsers()
    } catch (err) {
      setError('Erro ao deletar usuário')
    }
  }

  return (
    <div style={styles.container}>
      <h2>Usuários</h2>
      
      <form onSubmit={handleCreate} style={styles.form}>
        <input
          type="text"
          placeholder="Usuário"
          value={newUser.username}
          onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
          required
          style={styles.input}
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Senha"
          value={newUser.password}
          onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Adicionar Usuário</button>
      </form>

      {error && <p style={styles.error}>{error}</p>}
      {loading ? <p>Carregando...</p> : (
        <div style={styles.list}>
          {users.map(user => (
            <div key={user.id} style={styles.item}>
              <div>
                <strong>{user.username}</strong>
                <p>{user.email}</p>
                <small>{user.roles?.join(', ')}</small>
              </div>
              <button onClick={() => handleDelete(user.id)} style={styles.deleteBtn}>Deletar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px'
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap'
  },
  input: {
    padding: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    flex: 1,
    minWidth: '100px'
  },
  button: {
    padding: '8px 15px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: 'white',
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  deleteBtn: {
    padding: '5px 10px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  error: {
    color: '#dc3545',
    marginBottom: '10px'
  }
}
