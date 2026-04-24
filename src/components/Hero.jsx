import { useState, useEffect } from 'react'
import { IMG } from '../utils/config'
import { useWatchlist } from '../context/WatchlistContext'
import styles from './Hero.module.css'

export default function Hero({ items = [], onMoreInfo }) {
  const [current, setCurrent] = useState(0)
  const { toggleWatchlist, isInWatchlist } = useWatchlist()

  // Auto-rotate hero every 8 seconds
  useEffect(() => {
    if (items.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % Math.min(items.length, 5))
    }, 8000)
    return () => clearInterval(timer)
  }, [items.length])

  if (!items.length) return <div className={styles.skeleton} />

  const item = items[current]
  const title = item.title || item.name
  const backdrop = item.backdrop_path
    ? `${IMG.backdrop_orig}${item.backdrop_path}`
    : null
  const inList = isInWatchlist(item.id)

  const truncate = (str, n) =>
    str && str.length > n ? str.slice(0, n) + '...' : str

  return (
    <section className={styles.hero}>
      <div
        className={styles.backdrop}
        style={{ backgroundImage: backdrop ? `url(${backdrop})` : undefined }}
      />
      <div className={styles.gradientLeft} />
      <div className={styles.gradientBottom} />

      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          StreamFlix Original
        </div>

        <h1 className={styles.title}>{title}</h1>

        <div className={styles.meta}>
          <span className={styles.match}>
            {Math.floor(Math.random() * 15 + 85)}% Match
          </span>
          <span className={styles.year}>
            {(item.release_date || item.first_air_date || '').slice(0, 4)}
          </span>
          <span className={styles.ratingBadge}>
            {item.adult ? 'R' : 'TV-MA'}
          </span>
          <span className={styles.hd}>HD</span>
        </div>

        <p className={styles.overview}>{truncate(item.overview, 200)}</p>

        <div className={styles.btns}>
          <button
            className={styles.btnPlay}
            onClick={() => onMoreInfo(item)}
          >
            <span>▶</span> Play
          </button>
          <button
            className={styles.btnInfo}
            onClick={() => onMoreInfo(item)}
          >
            <span>ℹ</span> More Info
          </button>
          <button
            className={`${styles.btnList} ${inList ? styles.inList : ''}`}
            onClick={() => toggleWatchlist(item)}
            title={inList ? 'Remove from My List' : 'Add to My List'}
          >
            {inList ? '✓' : '+'}
          </button>
        </div>
      </div>

      {/* Dots navigation */}
      <div className={styles.dots}>
        {Array.from({ length: Math.min(items.length, 5) }).map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className={styles.maturity}>
        <span className={styles.maturityBadge}>{item.adult ? 'R' : 'TV-MA'}</span>
      </div>
    </section>
  )
}
