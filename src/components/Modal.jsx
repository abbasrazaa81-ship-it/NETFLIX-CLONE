import { useEffect } from 'react'
import { IMG } from '../utils/config'
import { useWatchlist } from '../context/WatchlistContext'
import MovieCard from './MovieCard'
import styles from './Modal.module.css'

export default function Modal({ modal, onClose, onCardClick }) {
  const { toggleWatchlist, isInWatchlist } = useWatchlist()

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  if (!modal) return null
  const { item, trailer, credits, similar, isMovie } = modal

  const title = item.title || item.name
  const backdrop = item.backdrop_path
    ? `${IMG.backdrop_lg}${item.backdrop_path}`
    : null
  const inList = isInWatchlist(item.id)
  const year = (item.release_date || item.first_air_date || '').slice(0, 4)
  const cast = credits?.cast?.slice(0, 5).map((c) => c.name).join(', ')
  const directors = credits?.crew
    ?.filter((c) => c.job === 'Director')
    .slice(0, 2)
    .map((c) => c.name)
    .join(', ')
  const creators = credits?.crew
    ?.filter((c) => c.job === 'Executive Producer')
    .slice(0, 2)
    .map((c) => c.name)
    .join(', ')

  const score = item.vote_average ? (item.vote_average * 10).toFixed(0) : null

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label={title}>
        {/* Close */}
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>

        {/* Hero — trailer or backdrop */}
        <div className={styles.hero}>
          {trailer ? (
            <iframe
              className={styles.trailer}
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&loop=1&playlist=${trailer.key}`}
              title="Trailer"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          ) : (
            <div
              className={styles.heroImg}
              style={{ backgroundImage: backdrop ? `url(${backdrop})` : undefined }}
            />
          )}
          <div className={styles.heroGrad} />
          <div className={styles.heroContent}>
            <h2 className={styles.heroTitle}>{title}</h2>
            <div className={styles.heroBtns}>
              <button className={styles.btnPlay} onClick={onClose}>
                <span>▶</span> Play
              </button>
              <button
                className={`${styles.btnList} ${inList ? styles.inList : ''}`}
                onClick={() => toggleWatchlist(item)}
              >
                {inList ? '✓' : '+'} {inList ? 'In My List' : 'My List'}
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={styles.body}>
          <div className={styles.grid}>
            {/* Left — meta + description */}
            <div className={styles.left}>
              <div className={styles.meta}>
                {score && <span className={styles.match}>{score}% Match</span>}
                {year && <span className={styles.year}>{year}</span>}
                <span className={styles.badge}>{item.adult ? 'R' : 'TV-MA'}</span>
                {item.runtime && (
                  <span className={styles.duration}>
                    {Math.floor(item.runtime / 60)}h {item.runtime % 60}m
                  </span>
                )}
                {item.number_of_seasons && (
                  <span className={styles.duration}>
                    {item.number_of_seasons} Season{item.number_of_seasons > 1 ? 's' : ''}
                  </span>
                )}
                <span className={styles.hd}>HD</span>
              </div>
              <p className={styles.overview}>{item.overview}</p>
            </div>

            {/* Right — credits */}
            <div className={styles.right}>
              {cast && (
                <p className={styles.credit}>
                  <span className={styles.creditLabel}>Cast: </span>
                  {cast}
                </p>
              )}
              {(directors || creators) && (
                <p className={styles.credit}>
                  <span className={styles.creditLabel}>
                    {isMovie ? 'Director: ' : 'Creator: '}
                  </span>
                  {directors || creators}
                </p>
              )}
              {item.genres?.length > 0 && (
                <p className={styles.credit}>
                  <span className={styles.creditLabel}>Genres: </span>
                  {item.genres.map((g) => g.name).join(', ')}
                </p>
              )}
              {item.vote_average > 0 && (
                <p className={styles.credit}>
                  <span className={styles.creditLabel}>Rating: </span>
                  ⭐ {item.vote_average.toFixed(1)} / 10
                </p>
              )}
            </div>
          </div>

          {/* Similar */}
          {similar?.length > 0 && (
            <div className={styles.similar}>
              <h3 className={styles.similarTitle}>More Like This</h3>
              <div className={styles.similarGrid}>
                {similar.map((s) => (
                  <div key={s.id} className={styles.similarCard} onClick={() => onCardClick(s)}>
                    <div className={styles.similarThumb}>
                      {s.backdrop_path || s.poster_path ? (
                        <img
                          src={`${IMG.backdrop_sm}${s.backdrop_path || s.poster_path}`}
                          alt={s.title || s.name}
                          loading="lazy"
                        />
                      ) : (
                        <div className={styles.similarPlaceholder}>
                          <span>{s.title || s.name}</span>
                        </div>
                      )}
                    </div>
                    <div className={styles.similarBody}>
                      <div className={styles.similarMatch}>
                        {(s.vote_average * 10).toFixed(0)}% Match
                      </div>
                      <h4 className={styles.similarName}>{s.title || s.name}</h4>
                      <p className={styles.similarDesc}>
                        {s.overview?.slice(0, 100)}{s.overview?.length > 100 ? '…' : ''}
                      </p>
                    </div>
                    <button
                      className={styles.similarAdd}
                      onClick={(e) => { e.stopPropagation(); toggleWatchlist(s) }}
                    >
                      {isInWatchlist(s.id) ? '✓' : '+'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
