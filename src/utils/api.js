import axios from 'axios'
import { TMDB_BASE, TMDB_KEY } from './config'

const tmdb = axios.create({
  baseURL: TMDB_BASE,
  params: { api_key: TMDB_KEY, language: 'en-US' },
})

// ── Movies ──────────────────────────────────
export const getNetflixOriginals = () =>
  tmdb.get('/discover/tv', { params: { with_networks: 213 } })

export const getTrending = () =>
  tmdb.get('/trending/all/week')

export const getTopRatedMovies = () =>
  tmdb.get('/movie/top_rated')

export const getActionMovies = () =>
  tmdb.get('/discover/movie', { params: { with_genres: 28 } })

export const getComedyMovies = () =>
  tmdb.get('/discover/movie', { params: { with_genres: 35 } })

export const getHorrorMovies = () =>
  tmdb.get('/discover/movie', { params: { with_genres: 27 } })

export const getRomanceMovies = () =>
  tmdb.get('/discover/movie', { params: { with_genres: 10749 } })

export const getDocumentaries = () =>
  tmdb.get('/discover/movie', { params: { with_genres: 99 } })

export const getAnimationMovies = () =>
  tmdb.get('/discover/movie', { params: { with_genres: 16 } })

export const getThrillerMovies = () =>
  tmdb.get('/discover/movie', { params: { with_genres: 53 } })

export const getSciFiMovies = () =>
  tmdb.get('/discover/movie', { params: { with_genres: 878 } })

// ── TV Shows ─────────────────────────────────
export const getPopularTV = () =>
  tmdb.get('/tv/popular')

export const getTopRatedTV = () =>
  tmdb.get('/tv/top_rated')

export const getCrimeTV = () =>
  tmdb.get('/discover/tv', { params: { with_genres: 80 } })

export const getDramaTV = () =>
  tmdb.get('/discover/tv', { params: { with_genres: 18 } })

// ── Detail ────────────────────────────────────
export const getMovieDetails = (id) =>
  tmdb.get(`/movie/${id}`)

export const getTVDetails = (id) =>
  tmdb.get(`/tv/${id}`)

export const getMovieVideos = (id) =>
  tmdb.get(`/movie/${id}/videos`)

export const getTVVideos = (id) =>
  tmdb.get(`/tv/${id}/videos`)

export const getMovieCredits = (id) =>
  tmdb.get(`/movie/${id}/credits`)

export const getTVCredits = (id) =>
  tmdb.get(`/tv/${id}/credits`)

export const getSimilarMovies = (id) =>
  tmdb.get(`/movie/${id}/similar`)

export const getSimilarTV = (id) =>
  tmdb.get(`/tv/${id}/similar`)

// ── Search ────────────────────────────────────
export const searchMulti = (query, page = 1) =>
  tmdb.get('/search/multi', { params: { query, page } })

export default tmdb
