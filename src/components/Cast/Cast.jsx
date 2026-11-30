import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMovieCredits } from '../services/tmdbApi';
import { Loader } from '../Loader/Loader';
import css from './Cast.module.css';

const AVATAR_PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="180" viewBox="0 0 120 180"><rect width="120" height="180" fill="%23e0e0e0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23666" font-family="sans-serif" font-size="14">No Photo</text></svg>';

const Cast = () => {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadCast = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchMovieCredits(movieId, controller.signal);
        setCast(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to load cast information.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadCast();

    return () => controller.abort();
  }, [movieId]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <p className={css.error}>{error}</p>;
  }

  if (cast.length === 0) {
    return <p>We don&apos;t have any cast information for this movie.</p>;
  }

  return (
    <ul className={css.list}>
      {cast.map(({ id, credit_id, name, character, profile_path }) => (
        <li key={credit_id || id} className={css.item}>
          <img
            src={
              profile_path
                ? `https://image.tmdb.org/t/p/w200${profile_path}`
                : AVATAR_PLACEHOLDER
            }
            alt={name}
            width="100"
            className={css.photo}
          />
          <p className={css.name}>{name}</p>
          <p className={css.character}>Character: {character || 'Unknown'}</p>
        </li>
      ))}
    </ul>
  );
};

export default Cast;