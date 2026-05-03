import { useState, useEffect } from 'react'
import MovieCard, { type Movie } from './components/MovieCard'
import axios from 'axios';




const App = () => {
const [movieTitle, setMovieTitle] = useState<string>("bullet train")
const [movies, setMovies] = useState<Movie[]>([]);


const API_KEY: string = import.meta.env.VITE_OMDB_API_KEY

const URL = `https://www.omdbapi.com/?s=${movieTitle}&apikey=${API_KEY}`;

useEffect(() => {
  const getTheMovie = async () => {
    const res = await axios.get(URL);

    if (res.data.Response === "False") {
      setMovies([]);
      return;
    }

    setMovies(res.data.Search);
  };

  getTheMovie();
}, []);

  
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
    {movies.map((movie)=>(
      <MovieCard key={movie.imdbID} Title={movie.Title} Year={movie.Year} Poster={movie.Poster} imdbID={movie.imdbID}/>
    ))}
    </div>
  )
}

export default App