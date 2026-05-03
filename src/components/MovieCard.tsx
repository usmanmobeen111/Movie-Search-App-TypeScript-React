export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Poster: string;
}

const MovieCard = ({ Title, Year, Poster }: Movie) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition">
      <img
        src={Poster !== "N/A" ? Poster : "/placeholder.png"}
        alt={Title}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold">{Title}</h2>
        <p className="text-gray-600">{Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;