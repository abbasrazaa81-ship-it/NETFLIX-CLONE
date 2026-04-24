import { useRef, useState } from 'react'
import MovieCard from './MovieCard'
import styles from './Row.module.css'

export default function Row({ title, items = [], onCardClick }) {
  const scrollRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const scroll = (dir) => {
    const el = scrollRef.current
    if (!el) return
    const amount = el.clientWidth * 0.85
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setAtStart(el.scrollLeft < 20)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 20)
  }

  if (!items.length) return null

  return (
    <section className={styles.row}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.explore}>Explore All &rsaquo;</span>
      </div>

      <div className={styles.wrapper}>
        {!atStart && (
          <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={() => scroll(-1)} aria-label="Scroll left">
            ‹
          </button>
        )}

        <div className={styles.scroller} ref={scrollRef} onScroll={onScroll}>
          {items.map((item) => (
            <MovieCard key={item.id} item={item} onClick={onCardClick} />
          ))}
        </div>

        {!atEnd && (
          <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={() => scroll(1)} aria-label="Scroll right">
            ›
          </button>
        )}
      </div>
    </section>
  )
}
