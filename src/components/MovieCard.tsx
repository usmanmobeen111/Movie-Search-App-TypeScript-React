export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Poster: string;
}

const MovieCard = ({ Title, Year, Poster }: Movie) => {
  return (
    <div>
      <img src={Poster} alt={Title} />
      <h2>{Title}</h2>
      <p>{Year}</p>
    </div>
  );
};

export default MovieCard;