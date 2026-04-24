import { createContext, useContext, useState, useEffect } from 'react'

const WatchlistContext = createContext(null)

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sf_watchlist') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('sf_watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  const isInWatchlist = (id) => watchlist.some((item) => item.id === id)

  const toggleWatchlist = (item) => {
    setWatchlist((prev) =>
      isInWatchlist(item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    )
  }

  return (
    <WatchlistContext.Provider value={{ watchlist, toggleWatchlist, isInWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  )
}

export const useWatchlist = () => {
  const ctx = useContext(WatchlistContext)
  if (!ctx) throw new Error('useWatchlist must be used inside WatchlistProvider')
  return ctx
}
