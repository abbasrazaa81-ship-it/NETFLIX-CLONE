import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchMulti } from '../utils/api'
import { useModal } from '../hooks/useModal'
import MovieCard from '../components/MovieCard'
import Modal from '../components/Modal'
import styles from './Search.module.css'

export default function Search() {
  const [searchParams] = useSearchParams()
  const initialQ = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQ)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const { modal, openModal, closeModal } = useModal()
  const debounceRef = useRef(null)

  useEffect(() => {
    setQuery(initialQ)
  }, [initialQ])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      doSearch(query, 1)
    }, 400)
    return () => clearTimeout(debounceRef.current)
  }, [query])

  async function doSearch(q, p) {
    setLoading(true)
    try {
      const res = await searchMulti(q, p)
      const filtered = res.data.results.filter(
        (r) => r.media_type !== 'person' && (r.poster_path || r.backdrop_path)
      )
      setResults(p === 1 ? filtered : (prev) => [...prev, ...filtered])
      setTotalPages(res.data.total_pages)
      setPage(p)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const loadMore = () => doSearch(query, page + 1)

  return (
    <main className={styles.page}>
      <div className={styles.searchBar}>
        <span className={styles.icon}>⌕</span>
        <input
          autoFocus
          className={styles.input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search titles, actors, genres..."
        />
        {query && (
          <button className={styles.clear} onClick={() => setQuery('')}>✕</button>
        )}
      </div>

      {query && (
        <p className={styles.resultsLabel}>
          {loading ? 'Searching…' : `Results for "${query}"`}
        </p>
      )}

      {!query && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🔍</div>
          <p>Type to search movies and shows</p>
        </div>
      )}

      <div className={styles.grid}>
        {results.map((item) => (
          <MovieCard key={item.id} item={item} onClick={openModal} />
        ))}
      </div>

      {results.length > 0 && page < totalPages && (
        <div className={styles.loadMore}>
          <button className={styles.loadMoreBtn} onClick={loadMore} disabled={loading}>
            {loading ? 'Loading…' : 'Load More'}
          </button>
        </div>
      )}

      {modal && (
        <Modal
          modal={modal}
          onClose={closeModal}
          onCardClick={(item) => { closeModal(); setTimeout(() => openModal(item), 100) }}
        />
      )}
    </main>
  )
}
