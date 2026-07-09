import { useState, useEffect } from 'react'
import { bookService } from '../services/api'

export function Books() {
  const [books, setBooks] = useState([])
  const [newBook, setNewBook] = useState({ title: '', author: '', year: new Date().getFullYear() })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadBooks()
  }, [])

  const loadBooks = async () => {
    try {
      setLoading(true)
      const res = await bookService.list()
      setBooks(res.data)
    } catch (err) {
      setError('Erro ao carregar livros')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await bookService.create({
        ...newBook,
        year: parseInt(newBook.year),
        available: true
      })
      setNewBook({ title: '', author: '', year: new Date().getFullYear() })
      loadBooks()
    } catch (err) {
      setError('Erro ao criar livro')
    }
  }

  const handleDelete = async (id) => {
    try {
      await bookService.delete(id)
      loadBooks()
    } catch (err) {
      setError('Erro ao deletar livro')
    }
  }

  return (
    <div style={styles.container}>
      <h2>Livros</h2>
      
      <form onSubmit={handleCreate} style={styles.form}>
        <input
          type="text"
          placeholder="Título"
          value={newBook.title}
          onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
          required
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Autor"
          value={newBook.author}
          onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
          required
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Ano"
          value={newBook.year}
          onChange={(e) => setNewBook({ ...newBook, year: e.target.value })}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Adicionar Livro</button>
      </form>

      {error && <p style={styles.error}>{error}</p>}
      {loading ? <p>Carregando...</p> : (
        <div style={styles.list}>
          {books.map(book => (
            <div key={book.id} style={styles.item}>
              <div>
                <strong>{book.title}</strong>
                <p>{book.author} ({book.year})</p>
                <small>{book.available ? '✓ Disponível' : '✗ Emprestado'}</small>
              </div>
              <button onClick={() => handleDelete(book.id)} style={styles.deleteBtn}>Deletar</button>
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
