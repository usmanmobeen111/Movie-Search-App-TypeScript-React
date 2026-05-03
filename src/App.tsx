import { useState, useEffect, type FormEvent } from "react";
import axios from "axios";
import MovieCard, { type Movie } from "./components/MovieCard";

const App = () => {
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

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* 🔍 Search */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-4">🎬 Movie Finder</h1>

        <form onSubmit={handleMovieSearch} className="flex justify-center gap-2">
          <input
            type="text"
            placeholder="Search movies..."
            value={movieTitle}
            onChange={(e) => setMovieTitle(e.target.value)}
            className="px-4 py-2 rounded-md border w-64"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-md"
          >
            Search
          </button>
        </form>
      </div>

      {/* ⏳ Loading */}
      {loading && <p className="text-center text-lg">Loading...</p>}

      {/* 🎥 Movies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayMovies.map((movie) => (
          <MovieCard key={movie.imdbID} {...movie} />
        ))}
      </div>

      {/* ❌ No Results */}
      {!loading && displayMovies.length === 0 && (
        <p className="text-center text-red-500 mt-6">No movies found 😅</p>
      )}
    </div>
  );
};

export default App;