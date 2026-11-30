import { useEffect, useState } from 'react';
import { Loader } from '../../components/Loader/Loader';
import { MoviesList } from '../../components/MoviesList/MoviesList';
import { fetchTrendingMovies } from '../services/tmdbApi';
import css from './Home.module.css';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadTrending = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const results = await fetchTrendingMovies(controller.signal);
        setMovies(results);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to load trending movies.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadTrending();

    return () => controller.abort();
  }, []);

  return (
    <section>
      <h1 className={css.title}>Trending today</h1>
      {isLoading && <Loader />}
      {error && <p className={css.error}>{error}</p>}
      {movies.length > 0 && <MoviesList movies={movies} />}
    </section>
  );
};

export default Home;