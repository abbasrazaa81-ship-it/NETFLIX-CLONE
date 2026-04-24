import { useState, useCallback } from 'react'
import { getMovieVideos, getTVVideos, getMovieCredits, getTVCredits, getSimilarMovies, getSimilarTV } from '../utils/api'

export function useModal() {
  const [modal, setModal] = useState(null) // { item, trailer, credits, similar }
  const [loading, setLoading] = useState(false)

  const openModal = useCallback(async (item) => {
    setLoading(true)
    const isMovie = item.media_type === 'movie' || item.title !== undefined

    try {
      const [videosRes, creditsRes, similarRes] = await Promise.all([
        isMovie ? getMovieVideos(item.id) : getTVVideos(item.id),
        isMovie ? getMovieCredits(item.id) : getTVCredits(item.id),
        isMovie ? getSimilarMovies(item.id) : getSimilarTV(item.id),
      ])

      const trailer =
        videosRes.data.results.find(
          (v) => v.type === 'Trailer' && v.site === 'YouTube'
        ) || videosRes.data.results.find((v) => v.site === 'YouTube')

      setModal({
        item,
        trailer,
        credits: creditsRes.data,
        similar: similarRes.data.results.slice(0, 6),
        isMovie,
      })
    } catch (e) {
      setModal({ item, trailer: null, credits: null, similar: [], isMovie })
    } finally {
      setLoading(false)
    }
  }, [])

  const closeModal = useCallback(() => setModal(null), [])

  return { modal, loading, openModal, closeModal }
}
