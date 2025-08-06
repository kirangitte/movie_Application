import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../services/api';

const MovieCard = ({ movie }) => (
  <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
    <div className="movie-card">
      <img
        src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : ''}
        alt={movie.title}
      />
      <div>
        <div className="movie-card-title">{movie.title}</div>
        <div className="movie-card-rating">
          Rating: {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
        </div>
      </div>
    </div>
  </Link>
);

export default MovieCard;