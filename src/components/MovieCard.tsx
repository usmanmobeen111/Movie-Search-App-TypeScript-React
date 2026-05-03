import { useState } from "react";
import MoviePlaceHolder from "./MoviePlaceHolder";

export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Poster: string;
}

const MovieCard = ({ Title, Year, Poster }: Movie) => {
  const [imgError, setImgError] = useState(false);
  const showPoster = Poster && Poster !== "N/A" && !imgError;

  return (
    <div className="movie-card">
      {/* Poster Area */}
      <div className="movie-poster-wrapper">
        {showPoster ? (
          <img
            src={Poster}
            alt={Title}
            className="movie-poster-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <MoviePlaceHolder title={Title} />
        )}

        {/* Year badge */}
        <span className="movie-year-badge">{Year}</span>
      </div>

      {/* Info Panel */}
      <div className="movie-info">
        <h2 className="movie-title">{Title}</h2>
      </div>
    </div>
  );
};

export default MovieCard;