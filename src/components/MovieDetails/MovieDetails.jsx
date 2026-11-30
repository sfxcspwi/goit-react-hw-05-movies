import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useParams } from 'react-router-dom';
import { Loader } from '../../components/Loader/Loader';
import { fetchMovieDetails } from '../services/tmdbApi';
import css from './MovieDetails.module.css';

const POSTER_PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><rect width="300" height="450" fill="%23e0e0e0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23666" font-family="sans-serif" font-size="20">No Poster</text></svg>';

const MovieDetails = () => {
  const { movieId } = useParams();
  const location = useLocation();
  const backLinkHref = useRef(location.state?.from ?? '/');

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadMovie = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchMovieDetails(movieId, controller.signal);
        setMovie(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to load movie details.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadMovie();

    return () => controller.abort();
  }, [movieId]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <p className={css.error}>{error}</p>;
  }

  if (!movie) {
    return null;
  }

  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : 'N/A';
  const userScore = Math.round((movie.vote_average ?? 0) * 10);
  const genresText =
    movie.genres?.map(genre => genre.name).join(' ') || 'No genres';
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : POSTER_PLACEHOLDER;

  return (
    <article>
      <Link to={backLinkHref.current} className={css.backButton}>
        &larr; Go back
      </Link>

      <div className={css.movieCard}>
        <img
          src={posterUrl}
          alt={movie.title}
          width="250"
          className={css.poster}
        />

        <div className={css.info}>
          <h1 className={css.title}>
            {movie.title} ({releaseYear})
          </h1>
          <p className={css.text}>User Score: {userScore}%</p>

          <h2 className={css.subtitle}>Overview</h2>
          <p className={css.text}>{movie.overview || 'No overview.'}</p>

          <h3 className={css.subtitle}>Genres</h3>
          <p className={css.text}>{genresText}</p>
        </div>
      </div>

      <div className={css.additional}>
        <p className={css.additionalTitle}>Additional information</p>
        <ul className={css.subNavList}>
          <li>
            <Link to="cast" className={css.subNavLink}>
              Cast
            </Link>
          </li>
          <li>
            <Link to="reviews" className={css.subNavLink}>
              Reviews
            </Link>
          </li>
        </ul>
      </div>

      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </article>
  );
};

export default MovieDetails;