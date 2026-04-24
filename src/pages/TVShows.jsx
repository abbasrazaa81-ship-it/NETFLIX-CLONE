import Row from '../components/Row'
import Modal from '../components/Modal'
import { useModal } from '../hooks/useModal'
import { useFetch } from '../hooks/useFetch'
import {
  getPopularTV,
  getTopRatedTV,
  getNetflixOriginals,
  getCrimeTV,
  getDramaTV,
} from '../utils/api'
import styles from './Page.module.css'

export default function TVShows() {
  const { modal, openModal, closeModal } = useModal()

  const { data: popular }    = useFetch(getPopularTV)
  const { data: topRated }   = useFetch(getTopRatedTV)
  const { data: originals }  = useFetch(getNetflixOriginals)
  const { data: crime }      = useFetch(getCrimeTV)
  const { data: drama }      = useFetch(getDramaTV)

  const rows = [
    { title: 'Popular TV Shows',       data: popular?.results },
    { title: 'Top Rated Series',       data: topRated?.results },
    { title: 'StreamFlix Originals',   data: originals?.results },
    { title: 'Crime',                  data: crime?.results },
    { title: 'Drama',                  data: drama?.results },
  ]

  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>TV Shows</h1>
      {rows.map((row) =>
        row.data?.length ? (
          <Row key={row.title} title={row.title} items={row.data} onCardClick={openModal} />
        ) : null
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
