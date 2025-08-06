import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchSearchMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';

const SearchResult = () => {
  const { query } = useParams();
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchSearchMovies(query, page).then(data => {
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
    });
  }, [query, page]);

  return (
    <div>
      <h1 className="page-title">Search Results for "{query}"</h1>
      <div className="movie-list-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default SearchResult;