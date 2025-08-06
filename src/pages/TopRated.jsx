import React, { useEffect, useState } from 'react';
import { fetchTopRatedMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';

const TopRated = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchTopRatedMovies(page).then(data => {
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
    });
  }, [page]);

  return (
    <div>
      <h1 className="page-title">Top Rated Movies</h1>
      <div className="movie-list-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default TopRated;