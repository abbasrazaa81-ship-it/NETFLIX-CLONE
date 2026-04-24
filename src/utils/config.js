// ─────────────────────────────────────────────
//  HOW TO GET YOUR TMDB API KEY
//  1. Go to https://www.themoviedb.org/
//  2. Create a free account
//  3. Go to Settings → API → Create → Developer
//  4. Copy your "API Key (v3 auth)"
//  5. Paste it below as VITE_TMDB_KEY in a .env file
//     OR replace the empty string below directly
// ─────────────────────────────────────────────

export const TMDB_KEY = import.meta.env.VITE_TMDB_KEY || 'YOUR_TMDB_API_KEY_HERE'
export const TMDB_BASE = 'https://api.themoviedb.org/3'
export const IMG_BASE = 'https://image.tmdb.org/t/p'

// Image sizes
export const IMG = {
  poster_sm: `${IMG_BASE}/w185`,
  poster_md: `${IMG_BASE}/w342`,
  poster_lg: `${IMG_BASE}/w500`,
  backdrop_sm: `${IMG_BASE}/w780`,
  backdrop_lg: `${IMG_BASE}/w1280`,
  backdrop_orig: `${IMG_BASE}/original`,
}
