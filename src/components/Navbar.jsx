import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useWatchlist } from '../context/WatchlistContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { watchlist } = useWatchlist()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setQuery('')
    }
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.left}>
        <Link to="/" className={styles.logo}>NETFLIX</Link>
        <ul className={styles.links}>
          <li><Link to="/" className={isActive('/') ? styles.active : ''}>Home</Link></li>
          <li><Link to="/tv" className={isActive('/tv') ? styles.active : ''}>TV Shows</Link></li>
          <li><Link to="/movies" className={isActive('/movies') ? styles.active : ''}>Movies</Link></li>
          <li><Link to="/my-list" className={isActive('/my-list') ? styles.active : ''}>
            My List {watchlist.length > 0 && <span className={styles.badge}>{watchlist.length}</span>}
          </Link></li>
        </ul>
      </div>

      <div className={styles.right}>
        {searchOpen ? (
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <span className={styles.searchIcon}>⌕</span>
            <input
              autoFocus
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Titles, people, genres"
              onBlur={() => { if (!query) setSearchOpen(false) }}
            />
          </form>
        ) : (
          <button className={styles.iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search">
            ⌕
          </button>
        )}
        <Link to="/my-list" className={styles.avatar} aria-label="My list">U</Link>
      </div>
    </nav>
  )
}
