import { useState } from 'react'
import { IMG } from '../utils/config'
import { useWatchlist } from '../context/WatchlistContext'
import styles from './MovieCard.module.css'

export default function MovieCard({ item, onClick, size = 'md' }) {
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)
  const { toggleWatchlist, isInWatchlist } = useWatchlist()
  const inList = isInWatchlist(item.id)

  const title = item.title || item.name
  const posterUrl = item.backdrop_path
    ? `${IMG.backdrop_sm}${item.backdrop_path}`
    : item.poster_path
    ? `${IMG.poster_md}${item.poster_path}`
    : null

  const match = item._match || Math.floor(Math.random() * 20 + 78)
  const year = (item.release_date || item.first_air_date || '').slice(0, 4)

  const handleWatchlist = (e) => {
    e.stopPropagation()
    toggleWatchlist(item)
  }

  const handleClick = (e) => {
    e.stopPropagation()
    onClick(item)
  }

  return (
    <div
      className={`${styles.card} ${styles[size]} ${hovered ? styles.hovered : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(item)}
    >
      {/* Thumbnail */}
      <div className={styles.thumb}>
        {posterUrl && !imgError ? (
          <img
            src={posterUrl}
            alt={title}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={styles.placeholder}>
            <span>{title}</span>
          </div>
        )}
      </div>

      {/* Hover panel */}
      {hovered && (
        <div className={styles.panel}>
          <div className={styles.panelThumb}>
            {posterUrl && !imgError ? (
              <img src={posterUrl} alt={title} />
            ) : (
              <div className={styles.placeholder}><span>{title}</span></div>
            )}
            <div className={styles.panelGrad} />
          </div>

          <div className={styles.panelBody}>
            <div className={styles.panelActions}>
              <button className={`${styles.actionBtn} ${styles.playBtn}`} onClick={handleClick} aria-label="Play">
                ▶
              </button>
              <button
                className={`${styles.actionBtn} ${inList ? styles.inList : ''}`}
                onClick={handleWatchlist}
                aria-label={inList ? 'Remove from list' : 'Add to list'}
              >
                {inList ? '✓' : '+'}
              </button>
              <button className={styles.actionBtn} onClick={handleClick} aria-label="Like">
                👍
              </button>
              <button className={`${styles.actionBtn} ${styles.chevronBtn}`} onClick={handleClick} aria-label="More info">
                ⌄
              </button>
            </div>

            <div className={styles.panelMatch}>{match}% Match</div>

            <div className={styles.panelMeta}>
              <span className={styles.panelRating}>{item.adult ? 'R' : 'TV-MA'}</span>
              {year && <span>{year}</span>}
              <span className={styles.panelHd}>HD</span>
            </div>

            <div className={styles.panelGenres}>
              {item.genre_ids?.slice(0, 3).map((id, i) => (
                <span key={id}>
                  {i > 0 && <span className={styles.dot}>·</span>}
                  {GENRE_MAP[id] || 'Drama'}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const GENRE_MAP = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
  53: 'Thriller', 10752: 'War', 37: 'Western', 10759: 'Action & Adventure',
  10762: 'Kids', 10763: 'News', 10764: 'Reality', 10765: 'Sci-Fi & Fantasy',
  10766: 'Soap', 10767: 'Talk', 10768: 'War & Politics',
}
