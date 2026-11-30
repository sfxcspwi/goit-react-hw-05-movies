import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMovieReviews } from '../services/tmdbApi';
import { Loader } from '../Loader/Loader';
import css from './Reviews.module.css';

const Reviews = () => {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadReviews = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchMovieReviews(movieId, controller.signal);
        setReviews(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to load reviews.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadReviews();

    return () => controller.abort();
  }, [movieId]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <p className={css.error}>{error}</p>;
  }

  if (reviews.length === 0) {
    return <p>We don&apos;t have any reviews for this movie.</p>;
  }

  return (
    <ul className={css.list}>
      {reviews.map(({ id, author, content }) => (
        <li key={id} className={css.item}>
          <p className={css.author}>Author: {author}</p>
          <p className={css.content}>{content}</p>
        </li>
      ))}
    </ul>
  );
};

export default Reviews;