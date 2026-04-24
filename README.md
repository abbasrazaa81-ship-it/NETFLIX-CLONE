# StreamFlix — Netflix Clone

A full-featured Netflix clone built with React + Vite, powered by the TMDB API.

## Features

- 🎬 **Hero banner** — auto-rotating, real backdrops, play & more info buttons
- 📜 **Horizontal rows** — arrow-navigated scroll rows per genre/category
- 🃏 **Hover cards** — expand on hover with actions, match %, genres
- 🎞 **Modal with trailer** — YouTube trailer autoplay, cast, similar titles
- ❤️ **My List** — persistent watchlist via localStorage
- 🔍 **Search** — live multi-search with pagination (movies + TV)
- 📺 **TV Shows & Movies pages** — genre-based rows
- 📱 **Responsive** — works on mobile

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool / dev server |
| React Router v6 | Client-side routing |
| Axios | HTTP requests |
| TMDB API | Movie/TV data & images |
| CSS Modules | Scoped component styles |

## Setup

### 1. Get a TMDB API Key (free)

1. Go to [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. Create a free account
3. Navigate to **Settings → API → Create → Developer**
4. Copy your **API Key (v3 auth)**

### 2. Clone & install

```bash
# Install dependencies
npm install
```

### 3. Add your API key

```bash
# Copy the example env file
cp .env.example .env
```

Open `.env` and replace `your_tmdb_api_key_here` with your actual key:

```
VITE_TMDB_KEY=abc123yourkeyhere
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed top navbar with search
│   ├── Navbar.module.css
│   ├── Hero.jsx            # Auto-rotating hero banner
│   ├── Hero.module.css
│   ├── Row.jsx             # Horizontal scroll row
│   ├── Row.module.css
│   ├── MovieCard.jsx       # Card with hover panel
│   ├── MovieCard.module.css
│   ├── Modal.jsx           # Full detail modal + trailer
│   └── Modal.module.css
├── pages/
│   ├── Home.jsx            # Main page with all rows
│   ├── Movies.jsx          # Movies by genre
│   ├── TVShows.jsx         # TV shows by genre
│   ├── MyList.jsx          # Saved watchlist
│   └── Search.jsx          # Live search results
├── context/
│   └── WatchlistContext.jsx # Global watchlist state
├── hooks/
│   ├── useFetch.js         # Generic data fetching hook
│   └── useModal.js         # Modal + trailer fetching hook
├── utils/
│   ├── api.js              # All TMDB API calls
│   └── config.js           # API key + image URL helpers
├── App.jsx                 # Router + providers
├── main.jsx                # React entry point
└── index.css               # Global styles + CSS variables
```

## Build for Production

```bash
npm run build
npm run preview
```

## Extending

- **Add more rows**: Add a new fetch function in `utils/api.js` and import it in `Home.jsx`
- **Add a genre page**: Copy `Movies.jsx`, swap the fetch functions
- **Add auth**: Wire up Firebase Auth and protect `/my-list`
- **Add a video player**: Replace the iframe with a custom player using `react-player`
