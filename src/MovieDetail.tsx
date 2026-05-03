import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaArrowLeft, FaClock, FaFilm, FaUsers } from "react-icons/fa";
import { FaCalendarDays } from "react-icons/fa6";
import MoviePlaceHolder from "./components/MoviePlaceHolder";

interface MovieDetails {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Plot: string;
  Genre: string;
  Actors: string;
  Runtime: string;
  Director: string;
  imdbRating: string;
  Rated: string;
  Language: string;
  Country: string;
}

const MovieDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const API_KEY: string = import.meta.env.VITE_OMDB_API_KEY;

  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setImgError(false);
        const res = await axios.get(
          `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}&plot=full`
        );
        if (res.data.Response === "True") {
          setMovie(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch movie details:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="spinner" />
        <span>Loading movie…</span>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="detail-error">
        <p>Movie not found 😢</p>
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>
    );
  }

  const showPoster = movie.Poster && movie.Poster !== "N/A" && !imgError;
  const rating = parseFloat(movie.imdbRating);
  const ratingPercent = isNaN(rating) ? 0 : (rating / 10) * 100;

  return (
    <div className="detail-shell">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FaArrowLeft />
        <span>Back</span>
      </button>

      <div className="detail-layout">
        {/* Poster Column */}
        <div className="detail-poster-col">
          <div className="detail-poster-wrapper">
            {showPoster ? (
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="detail-poster-img"
                onError={() => setImgError(true)}
              />
            ) : (
              <MoviePlaceHolder title={movie.Title} />
            )}
          </div>

          {/* Rating Ring */}
          {movie.imdbRating && movie.imdbRating !== "N/A" && (
            <div className="rating-card">
              <svg className="rating-ring" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" className="ring-bg" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  className="ring-fill"
                  strokeDasharray={`${(ratingPercent / 100) * 213.6} 213.6`}
                  strokeDashoffset="53.4"
                />
              </svg>
              <div className="rating-text">
                <span className="rating-value">{movie.imdbRating}</span>
                <span className="rating-label">/10</span>
              </div>
              <p className="rating-caption">IMDb Rating</p>
            </div>
          )}
        </div>

        {/* Info Column */}
        <div className="detail-info-col">
          {/* Rated badge */}
          {movie.Rated && movie.Rated !== "N/A" && (
            <span className="rated-badge">{movie.Rated}</span>
          )}

          <h1 className="detail-title">{movie.Title}</h1>
          <p className="detail-year-dir">
            {movie.Year}
            {movie.Director && movie.Director !== "N/A" && (
              <> &nbsp;·&nbsp; Directed by <strong>{movie.Director}</strong></>
            )}
          </p>

          {/* Genre tags */}
          {movie.Genre && movie.Genre !== "N/A" && (
            <div className="genre-tags">
              {movie.Genre.split(", ").map((g) => (
                <span key={g} className="genre-tag">
                  {g}
                </span>
              ))}
            </div>
          )}

          {/* Meta pills */}
          <div className="meta-pills">
            {movie.Runtime && movie.Runtime !== "N/A" && (
              <span className="meta-pill">
                <FaClock /> {movie.Runtime}
              </span>
            )}
            {movie.Language && movie.Language !== "N/A" && (
              <span className="meta-pill">
                <FaFilm /> {movie.Language}
              </span>
            )}
            {movie.Country && movie.Country !== "N/A" && (
              <span className="meta-pill">
                <FaCalendarDays /> {movie.Country}
              </span>
            )}
          </div>

          {/* Plot */}
          {movie.Plot && movie.Plot !== "N/A" && (
            <div className="detail-section">
              <h3 className="detail-section-label">Synopsis</h3>
              <p className="detail-plot">{movie.Plot}</p>
            </div>
          )}

          {/* Cast */}
          {movie.Actors && movie.Actors !== "N/A" && (
            <div className="detail-section">
              <h3 className="detail-section-label">
                <FaUsers style={{ display: "inline", marginRight: "6px" }} />
                Cast
              </h3>
              <div className="cast-tags">
                {movie.Actors.split(", ").map((actor) => (
                  <span key={actor} className="cast-tag">
                    {actor}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;