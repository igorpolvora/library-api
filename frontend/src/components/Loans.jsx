import { useState, useEffect } from 'react'
import { loanService, bookService, userService } from '../services/api'

export function Loans() {
  const [loans, setLoans] = useState([])
  const [books, setBooks] = useState([])
  const [users, setUsers] = useState([])
  const [newLoan, setNewLoan] = useState({ bookId: '', userId: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [loansRes, booksRes, usersRes] = await Promise.all([
        loanService.list(),
        bookService.list(),
        userService.list()
      ])
      setLoans(loansRes.data)
      setBooks(booksRes.data)
      setUsers(usersRes.data)
    } catch (err) {
      setError('Erro ao carregar dados')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await loanService.create({
        book: { id: parseInt(newLoan.bookId) },
        user: { id: parseInt(newLoan.userId) }
      })
      setNewLoan({ bookId: '', userId: '' })
      loadData()
    } catch (err) {
      setError(err.response?.data || 'Erro ao criar empréstimo')
    }
  }

  const handleReturn = async (id) => {
    try {
      await loanService.returnBook(id)
      loadData()
    } catch (err) {
      setError('Erro ao devolver livro')
    }
  }

  return (
    <div style={styles.container}>
      <h2>Empréstimos</h2>
      
      <form onSubmit={handleCreate} style={styles.form}>
        <select
          value={newLoan.bookId}
          onChange={(e) => setNewLoan({ ...newLoan, bookId: e.target.value })}
          required
          style={styles.input}
        >
          <option value="">Selecione um livro</option>
          {books.filter(b => b.available).map(b => (
            <option key={b.id} value={b.id}>{b.title}</option>
          ))}
        </select>
        <select
          value={newLoan.userId}
          onChange={(e) => setNewLoan({ ...newLoan, userId: e.target.value })}
          required
          style={styles.input}
        >
          <option value="">Selecione um usuário</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>{u.username}</option>
          ))}
        </select>
        <button type="submit" style={styles.button}>Criar Empréstimo</button>
      </form>

      {error && <p style={styles.error}>{error}</p>}
      {loading ? <p>Carregando...</p> : (
        <div style={styles.list}>
          {loans.map(loan => (
            <div key={loan.id} style={styles.item}>
              <div>
                <strong>{loan.book?.title}</strong>
                <p>Usuário: {loan.user?.username}</p>
                <small>Emprestado: {loan.loanDate} | Devolução: {loan.dueDate}</small>
                {loan.returnDate && <p>✓ Devolvido: {loan.returnDate}</p>}
              </div>
              {!loan.returnDate && (
                <button onClick={() => handleReturn(loan.id)} style={styles.returnBtn}>Devolver</button>
              )}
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
  returnBtn: {
    padding: '5px 10px',
    backgroundColor: '#ffc107',
    color: 'black',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  error: {
    color: '#dc3545',
    marginBottom: '10px'
  }
}
