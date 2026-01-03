import React from 'react';
import { useDispatch } from 'react-redux';
import { setSelectedMovie } from '../reducers/movieSlice';

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();
  const IMG_BASE = "https://image.tmdb.org/t/p/w342";

  const handleClick = () => {
    // We dispatch the ID. The App will catch this and render MovieDetails.
    // Alternatively, we can fetch here, but prompt implies MovieDetails handles fetching.
    dispatch(setSelectedMovie(movie.id));
  };

  const posterUrl = movie.poster_path ? `${IMG_BASE}${movie.poster_path}` : 'https://via.placeholder.com/342x513';

  return (
    <article style={styles.card} onClick={handleClick}>
      <img src={posterUrl} alt={movie.title} style={styles.poster} />
      <div style={styles.body}>
        <h3 style={styles.title}>{movie.title}</h3>
        <p style={styles.overview}>
          {movie.overview ? (movie.overview.length > 120 ? movie.overview.substring(0, 120) + '...' : movie.overview) : 'No overview.'}
        </p>
      </div>
    </article>
  );
};

const styles = {
  card: {
    background: '#1f1f1f',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
  },
  poster: {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
    backgroundColor: '#333',
  },
  body: { padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' },
  title: { fontSize: '1.1rem', margin: '0 0 0.5rem 0', color: '#fff' },
  overview: { fontSize: '0.9rem', color: '#b3b3b3', lineHeight: 1.4, margin: 0 },
};

export default MovieCard;