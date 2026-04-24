import { useWatchlist } from '../context/WatchlistContext'
import { useModal } from '../hooks/useModal'
import MovieCard from '../components/MovieCard'
import Modal from '../components/Modal'
import styles from './MyList.module.css'

export default function MyList() {
  const { watchlist } = useWatchlist()
  const { modal, openModal, closeModal } = useModal()

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>My List</h1>
      {watchlist.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🎬</div>
          <p className={styles.emptyText}>Your list is empty</p>
          <p className={styles.emptyHint}>
            Browse movies and shows and hit <strong>+</strong> to add them here.
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {watchlist.map((item) => (
            <MovieCard key={item.id} item={item} onClick={openModal} size="md" />
          ))}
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
