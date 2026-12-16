import { useState } from "react";
import "./App.css";

const API_KEY = "YOUR_OMDB_API_KEY";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const searchMovies = async (nextPage = 1) => {
    if (!search.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setError("");
    setSelected(null);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}&page=${nextPage}`
      );
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        setTotal(Number(data.totalResults));
        setPage(nextPage);
      } else {
        setMovies([]);
        setTotal(0);
        setError(data.Error || "No movies found.");
      }
    } catch {
      setError("Unable to load movies. Check your internet connection.");
    }

    setLoading(false);
  };

  const showDetails = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
      );
      const data = await response.json();
      if (data.Response === "True") setSelected(data);
    } catch {
      setError("Unable to load movie details.");
    }
    setLoading(false);
  };

  const toggleFavorite = (movie) => {
    setFavorites((old) =>
      old.some((item) => item.imdbID === movie.imdbID)
        ? old.filter((item) => item.imdbID !== movie.imdbID)
        : [...old, movie]
    );
  };

  return (
    <div className="app">
      <header>
        <h1>🎬 Movie Search</h1>
        <p>Find your favourite movies</p>
      </header>

      <div className="search-box">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchMovies(1)}
          placeholder="Search movies..."
        />
        <button onClick={() => searchMovies(1)}>Search</button>
      </div>

      <h2>⭐ Favourite Movies ({favorites.length})</h2>
      <div className="favorites">
        {favorites.map((movie) => (
          <span key={movie.imdbID}>{movie.Title}</span>
        ))}
      </div>

      {loading && <h3>Loading...</h3>}
      {error && <p className="error">{error}</p>}

      {selected && (
        <div className="details">
          <button onClick={() => setSelected(null)}>← Back</button>
          <h2>{selected.Title}</h2>
          <img src={selected.Poster !== "N/A" ? selected.Poster : ""} alt={selected.Title} />
          <p><b>Year:</b> {selected.Year}</p>
          <p><b>Genre:</b> {selected.Genre}</p>
          <p><b>Director:</b> {selected.Director}</p>
          <p><b>Actors:</b> {selected.Actors}</p>
          <p><b>IMDb Rating:</b> {selected.imdbRating}</p>
          <p>{selected.Plot}</p>
        </div>
      )}

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/300x450?text=No+Poster"}
              alt={movie.Title}
            />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <button onClick={() => showDetails(movie.imdbID)}>
              View Details
            </button>
            <button onClick={() => toggleFavorite(movie)}>
              {favorites.some((item) => item.imdbID === movie.imdbID)
                ? "❤️ Remove Favorite"
                : "🤍 Add Favorite"}
            </button>
          </div>
        ))}
      </div>

      {movies.length > 0 && !selected && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => searchMovies(page - 1)}>
            Previous
          </button>
          <span>Page {page} of {Math.ceil(total / 10)}</span>
          <button
            disabled={page >= Math.ceil(total / 10)}
            onClick={() => searchMovies(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default App;