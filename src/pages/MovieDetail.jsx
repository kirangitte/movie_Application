import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMovieDetail, fetchMovieCast, IMAGE_BASE_URL } from '../services/api';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    fetchMovieDetail(id).then(setMovie);
    fetchMovieCast(id).then(data => setCast(data.cast || []));
  }, [id]);

  if (!movie) return <div className="loading">Loading...</div>;

  return (
    <div className="movie-detail-container">
      <div className="movie-banner">
        <div className="poster-info">
          <img
            className="poster"
            src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : ''}
            alt={movie.title}
          />
          <div className="info">
            <h1>{movie.title}</h1>
            <p className="rating">Rating: <span>{movie.vote_average}</span></p>
            <div className="details">
              <span className="badge">{movie.runtime} min</span>
              <span>{movie.genres?.map(g => g.name).join(', ')}</span>
            </div>
            <p>Release Date: {movie.release_date}</p>
            <div className="overview">
              <h2>Overview</h2>
              <p>{movie.overview}</p>
            </div>
          </div>
        </div>
        {/* <div className="banner-image">
          {movie.backdrop_path && (
            <img
              src={`${IMAGE_BASE_URL}${movie.backdrop_path}`}
              alt="Backdrop"
              className="backdrop"
            />
          )}
        </div> */}
      </div>
      <div className="cast-section">
        <h2>Cast</h2>
        <div className="cast-list">
          {cast.slice(0, 10).map(actor => (
            <div key={actor.cast_id} className="cast-card">
              <img
                src={actor.profile_path ? `${IMAGE_BASE_URL}${actor.profile_path}` : 'https://via.placeholder.com/100x150'}
                alt={actor.name}
              />
              <p className="actor-name">{actor.name}</p>
              <p className="character">as {actor.character}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
