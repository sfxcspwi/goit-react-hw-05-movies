const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = 'a5adecd44eaa64e22163e218fc0e09f0';

const fetchFromTmdb = async (endpoint, params = {}, signal) => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    language: 'en-US',
    ...params,
  });

  const response = await fetch(`${BASE_URL}${endpoint}?${searchParams}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status}`);
  }

  return response.json();
};

export const fetchTrendingMovies = async signal => {
  const data = await fetchFromTmdb('/trending/movie/day', {}, signal);
  return data.results;
};

export const searchMoviesByQuery = async (query, signal) => {
  const data = await fetchFromTmdb('/search/movie', { query }, signal);
  return data.results;
};

export const fetchMovieDetails = (movieId, signal) => {
  return fetchFromTmdb(`/movie/${movieId}`, {}, signal);
};

export const fetchMovieCredits = async (movieId, signal) => {
  const data = await fetchFromTmdb(`/movie/${movieId}/credits`, {}, signal);
  return data.cast;
};

export const fetchMovieReviews = async (movieId, signal) => {
  const data = await fetchFromTmdb(`/movie/${movieId}/reviews`, {}, signal);
  return data.results;
};