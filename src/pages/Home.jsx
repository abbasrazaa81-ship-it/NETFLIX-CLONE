import { useState } from 'react'
import Hero from '../components/Hero'
import Row from '../components/Row'
import Modal from '../components/Modal'
import { useModal } from '../hooks/useModal'
import { useFetch } from '../hooks/useFetch'
import {
  getTrending,
  getNetflixOriginals,
  getTopRatedMovies,
  getActionMovies,
  getComedyMovies,
  getHorrorMovies,
  getDocumentaries,
  getSciFiMovies,
  getThrillerMovies,
  getPopularTV,
  getTopRatedTV,
} from '../utils/api'
import styles from './Home.module.css'

export default function Home() {
  const { modal, openModal, closeModal } = useModal()

  const { data: trending }    = useFetch(getTrending)
  const { data: originals }   = useFetch(getNetflixOriginals)
  const { data: topMovies }   = useFetch(getTopRatedMovies)
  const { data: action }      = useFetch(getActionMovies)
  const { data: comedy }      = useFetch(getComedyMovies)
  const { data: horror }      = useFetch(getHorrorMovies)
  const { data: docs }        = useFetch(getDocumentaries)
  const { data: scifi }       = useFetch(getSciFiMovies)
  const { data: thriller }    = useFetch(getThrillerMovies)
  const { data: popularTV }   = useFetch(getPopularTV)
  const { data: topTV }       = useFetch(getTopRatedTV)

  const heroItems = trending?.results?.filter((i) => i.backdrop_path) || []

  const rows = [
    { title: 'Trending Now',            data: trending?.results },
    { title: 'StreamFlix Originals',    data: originals?.results },
    { title: 'Top Rated Movies',        data: topMovies?.results },
    { title: 'Popular TV Shows',        data: popularTV?.results },
    { title: 'Action & Adventure',      data: action?.results },
    { title: 'Sci-Fi Universe',         data: scifi?.results },
    { title: 'Thrillers',               data: thriller?.results },
    { title: 'Comedy',                  data: comedy?.results },
    { title: 'Horror',                  data: horror?.results },
    { title: 'Top Rated TV',            data: topTV?.results },
    { title: 'Documentaries',           data: docs?.results },
  ]

  return (
    <main className={styles.main}>
      <Hero items={heroItems} onMoreInfo={openModal} />

      <div className={styles.rows}>
        {rows.map((row) =>
          row.data?.length ? (
            <Row
              key={row.title}
              title={row.title}
              items={row.data}
              onCardClick={openModal}
            />
          ) : null
        )}
      </div>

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
