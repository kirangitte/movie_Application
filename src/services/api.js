const API_KEY = process.env.REACT_APP_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Get all popular movies
export const fetchPopularMovies = async (page = 1) => {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`);
  return res.json();
};

// Get movie detail
export const fetchMovieDetail = async (movie_id) => {
  const res = await fetch(`${BASE_URL}/movie/${movie_id}?api_key=${API_KEY}&language=en-US`);
  return res.json();
};

// Get movie cast detail
export const fetchMovieCast = async (movie_id) => {
  const res = await fetch(`${BASE_URL}/movie/${movie_id}/credits?api_key=${API_KEY}&language=en-US`);
  return res.json();
};

// Get upcoming movies
export const fetchUpcomingMovies = async (page = 1) => {
  const res = await fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`);
  return res.json();
};

// Get top-rated movies
export const fetchTopRatedMovies = async (page = 1) => {
  const res = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`);
  return res.json();
};

// Get search result
export const fetchSearchMovies = async (movie_name, page = 1) => {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(movie_name)}&page=${page}`);
  return res.json();
};
