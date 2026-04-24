import Row from '../components/Row'
import Modal from '../components/Modal'
import { useModal } from '../hooks/useModal'
import { useFetch } from '../hooks/useFetch'
import {
  getTopRatedMovies,
  getActionMovies,
  getComedyMovies,
  getHorrorMovies,
  getRomanceMovies,
  getDocumentaries,
  getSciFiMovies,
  getThrillerMovies,
  getAnimationMovies,
} from '../utils/api'
import styles from './Page.module.css'

export default function Movies() {
  const { modal, openModal, closeModal } = useModal()

  const { data: topRated }   = useFetch(getTopRatedMovies)
  const { data: action }     = useFetch(getActionMovies)
  const { data: comedy }     = useFetch(getComedyMovies)
  const { data: horror }     = useFetch(getHorrorMovies)
  const { data: romance }    = useFetch(getRomanceMovies)
  const { data: docs }       = useFetch(getDocumentaries)
  const { data: scifi }      = useFetch(getSciFiMovies)
  const { data: thriller }   = useFetch(getThrillerMovies)
  const { data: animation }  = useFetch(getAnimationMovies)

  const rows = [
    { title: 'Top Rated Movies',   data: topRated?.results },
    { title: 'Action',             data: action?.results },
    { title: 'Sci-Fi',             data: scifi?.results },
    { title: 'Thriller',           data: thriller?.results },
    { title: 'Comedy',             data: comedy?.results },
    { title: 'Horror',             data: horror?.results },
    { title: 'Romance',            data: romance?.results },
    { title: 'Animation',          data: animation?.results },
    { title: 'Documentaries',      data: docs?.results },
  ]

  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>Movies</h1>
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
