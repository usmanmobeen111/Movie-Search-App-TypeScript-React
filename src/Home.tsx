import { useState, useEffect, type FormEvent } from "react";
import axios from "axios";
import MovieCard, { type Movie } from "./components/MovieCard";

const Home = () => {
  const popularMoviesList = ["avatar", "bullet train", "the lion king"];

  const [movieTitle, setMovieTitle] = useState<string>("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const API_KEY: string = import.meta.env.VITE_OMDB_API_KEY;

  // 🔥 Fetch popular movies
  const getPopularMovies = async () => {
    try {
      setLoading(true);

      const responses = await Promise.all(
        popularMoviesList.map((movie) =>
          axios.get(`https://www.omdbapi.com/?s=${movie}&apikey=${API_KEY}`)
        )
      );

      const allMovies = responses.flatMap((res) =>
        res.data.Response === "True" ? res.data.Search : []
      );

      setPopularMovies(allMovies);
    } catch (error) {
      console.error("Error fetching popular movies:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔍 Search movies
  const getTheMovie = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);

      const res = await axios.get(
        `https://www.omdbapi.com/?s=${searchQuery}&apikey=${API_KEY}`
      );

      if (res.data.Response === "False") {
        setMovies([]);
        return;
      }

      setMovies(res.data.Search);
    } catch (error) {
      console.error("Error searching movie:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieSearch = (e: FormEvent) => {
    e.preventDefault();
    getTheMovie(movieTitle);
  };

  useEffect(() => {
    getPopularMovies();
  }, []);

  const displayMovies = movies.length > 0 ? movies : popularMovies;
  const isSearch = movies.length > 0;

  return (
    <div className="app-shell">
      {/* 🔍 Search Header */}
      <div className="search-header">
        <h1 className="app-title">🎬 Movie Finder</h1>
        <p className="app-subtitle">Search millions of movies instantly</p>

        <form onSubmit={handleMovieSearch} className="search-form">
          <input
            id="movie-search-input"
            type="text"
            placeholder="Search movies..."
            value={movieTitle}
            onChange={(e) => setMovieTitle(e.target.value)}
            className="search-input"
          />
          <button id="movie-search-btn" type="submit" className="search-btn">
            Search
          </button>
        </form>
      </div>

      {/* ⏳ Loading */}
      {loading && (
        <div className="loading-wrapper">
          <div className="spinner" />
          <span>Fetching movies…</span>
        </div>
      )}

      {/* 🎥 Movies Grid */}
      {!loading && displayMovies.length > 0 && (
        <>
          <p className="section-label">
            {isSearch ? `Results for "${movieTitle}"` : "Popular Movies"}
          </p>
          <div className="movies-grid">
            {displayMovies.map((movie) => (
              <MovieCard key={movie.imdbID} {...movie} />
            ))}
          </div>
        </>
      )}

      {/* ❌ No Results */}
      {!loading && displayMovies.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">😅</div>
          <p>No movies found. Try a different search!</p>
        </div>
      )}
    </div>
  );
};

export default Home;