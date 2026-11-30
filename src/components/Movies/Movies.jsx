import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader } from '../../components/Loader/Loader';
import { MoviesList } from '../../components/MoviesList/MoviesList';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { searchMoviesByQuery } from '../services/tmdbApi';
import css from './Movies.module.css';

const Movies = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const query = searchParams.get('query') ?? '';

  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }

    const controller = new AbortController();

    const loadMovies = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const results = await searchMoviesByQuery(query, controller.signal);
        setMovies(results);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to search movies.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadMovies();

    return () => controller.abort();
  }, [query]);

  const handleSearch = newQuery => {
    setSearchParams(newQuery ? { query: newQuery } : {});
  };

  return (
    <section>
      <SearchBar initialQuery={query} onSubmit={handleSearch} />
      {isLoading && <Loader />}
      {error && <p className={css.error}>{error}</p>}
      {movies.length > 0 && <MoviesList movies={movies} />}
    </section>
  );
};

export default Movies;