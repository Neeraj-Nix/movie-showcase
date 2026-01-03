import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { clearSelectedMovie } from '../reducers/movieSlice';

const MovieDetails = ({ movieId, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  const API_KEY = 'e366d974f73ae203397850eadc7bce1f';
  const BASE_URL = 'https://api.themoviedb.org/3';

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const [movieRes, creditsRes, videosRes] = await Promise.all([
          axios.get(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`),
          axios.get(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`),
          axios.get(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`)
        ]);

        setDetails({
          ...movieRes.data,
          cast: creditsRes.data.cast.slice(0, 6),
          trailer: videosRes.data.results.find(v => v.site === 'YouTube' && v.type === 'Trailer')
        });
      } catch (err) {
        setError('Failed to load movie details.');
      } finally {
        setLoading(false);
      }
    };

    if (movieId) fetchDetails();
  }, [movieId]);

  const handleClose = () => {
    dispatch(clearSelectedMovie());
    if (onClose) onClose();
  };

  if (loading) return <div style={styles.center}>Loading details...</div>;
  if (error) return <div style={styles.center}>{error}</div>;
  if (!details) return null;

  const genres = details.genres.map(g => g.name).join(', ');
  const backdropUrl = details.backdrop_path ? `https://image.tmdb.org/t/p/original${details.backdrop_path}` : '';
  const posterUrl = details.poster_path ? `https://image.tmdb.org/t/p/w342${details.poster_path}` : '';

  return (
    <div style={styles.overlay} onClick={handleClose}>
      <div style={styles.content} onClick={e => e.stopPropagation()}>
        <button onClick={handleClose} style={styles.closeBtn}>&times;</button>
        
        {backdropUrl && <img src={backdropUrl} alt="Backdrop" style={styles.backdrop} />}
        
        <div style={styles.body}>
          <img src={posterUrl} alt="Poster" style={styles.poster} />
          <div style={styles.info}>
            <h2>{details.title}</h2>
            <div style={styles.meta}>
              <span>⭐ {details.vote_average.toFixed(1)}</span>
              <span>({details.release_date?.split('-')[0]})</span>
              <span>{details.runtime} min</span>
              <span>{genres}</span>
            </div>
            <p style={styles.synopsis}>{details.overview}</p>

            {details.trailer && (
              <div style={styles.section}>
                <h4 style={styles.sectionTitle}>Trailer</h4>
                <div style={styles.videoContainer}>
                  <iframe 
                    src={`https://www.youtube.com/embed/${details.trailer.key}`} 
                    frameBorder="0" 
                    allowFullScreen 
                    style={{width: '100%', height: '100%'}}
                  />
                </div>
              </div>
            )}

            <div style={styles.section}>
              <h4 style={styles.sectionTitle}>Cast</h4>
              <div style={styles.castGrid}>
                {details.cast.map(actor => (
                  <div key={actor.id} style={styles.castMember}>
                    <img 
                      src={actor.profile_path ? `https://image.tmdb.org/t/p/w200${actor.profile_path}` : 'https://via.placeholder.com/100'} 
                      alt={actor.name} 
                      style={styles.castImg} 
                    />
                    <div style={styles.castName}>{actor.name}</div>
                    <div style={styles.castChar}>{actor.character}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    background: 'rgba(0,0,0,0.85)', zIndex: 2000, display: 'flex',
    alignItems: 'center', justifyContent: 'center', padding: '2rem'
  },
  content: {
    background: '#181818', width: '100%', maxWidth: '900px', borderRadius: '12px',
    overflow: 'hidden', position: 'relative', maxHeight: '90vh', overflowY: 'auto'
  },
  closeBtn: { position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.6)', color: '#fff', border: 'none', fontSize: '1.5rem', cursor: 'pointer', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%' },
  backdrop: { width: '100%', height: '350px', objectFit: 'cover', maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)' },
  body: { display: 'grid', gridTemplateColumns: '200px 1fr', gap: '2rem', padding: '0 2rem 2rem 2rem', marginTop: '-80px', position: 'relative' },
  poster: { width: '100%', borderRadius: '8px', boxShadow: '0 5px 15px rgba(0,0,0,0.5)' },
  info: { color: '#fff' },
  meta: { display: 'flex', gap: '1rem', marginBottom: '1rem', color: '#ddd' },
  synopsis: { color: '#ccc', lineHeight: 1.6, marginBottom: '1.5rem' },
  section: { marginBottom: '2rem' },
  sectionTitle: { marginBottom: '1rem', borderLeft: '4px solid #e50914', paddingLeft: '10px' },
  videoContainer: { position: 'relative', paddingBottom: '56.25%', height: 0, background: '#000', borderRadius: '8px', overflow: 'hidden' },
  castGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '1rem' },
  castMember: { textAlign: 'center' },
  castImg: { width: '100%', borderRadius: '6px', marginBottom: '0.3rem' },
  castName: { fontSize: '0.8rem', color: '#fff' },
  castChar: { fontSize: '0.75rem', color: '#888' },
  center: { textAlign: 'center', color: '#fff', padding: '2rem' }
};

export default MovieDetails;