import { FaFilm } from "react-icons/fa";

interface MoviePlaceHolderProps {
  title?: string;
}

const MoviePlaceHolder = ({ title }: MoviePlaceHolderProps) => {
  return (
    <div className="movie-placeholder">
      <div className="movie-placeholder-icon-wrapper">
        <FaFilm className="movie-placeholder-icon" />
      </div>
      {title && <p className="movie-placeholder-title">{title}</p>}
    </div>
  );
};

export default MoviePlaceHolder;