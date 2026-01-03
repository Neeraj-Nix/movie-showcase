import React, { useState } from 'react';

const Carousel = ({ items = [] }) => {
  const [index, setIndex] = useState(0);
  const topMovies = items.slice(0, 8);
  const IMG_BASE = "https://image.tmdb.org/t/p/original";

  const handleNext = () => setIndex((prev) => (prev + 1) % topMovies.length);
  const handlePrev = () => setIndex((prev) => (prev - 1 + topMovies.length) % topMovies.length);

  return (
    <div style={styles.container}>
      <div style={{ ...styles.track, transform: `translateX(-${index * 100}%)` }}>
        {topMovies.map((movie) => (
          <div key={movie.id} style={styles.slide}>
            <img 
              src={movie.backdrop_path ? `${IMG_BASE}${movie.backdrop_path}` : 'https://via.placeholder.com/1200x400'} 
              alt={movie.title} 
              style={styles.image} 
            />
            <div style={styles.caption}>
              <h3>{movie.title}</h3>
              <p>⭐ {movie.vote_average.toFixed(1)}</p>
            </div>
          </div>
        ))}
      </div>
      <button onClick={handlePrev} style={styles.btnPrev}>❮</button>
      <button onClick={handleNext} style={styles.btnNext}>❯</button>
    </div>
  );
};

const styles = {
  container: { position: 'relative', overflow: 'hidden', borderRadius: '12px', marginBottom: '3rem', background: '#000', height: '320px' },
  track: { display: 'flex', transition: 'transform 0.4s ease-in-out', height: '100%' },
  slide: { minWidth: '100%', position: 'relative' },
  image: { width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 },
  caption: { position: 'absolute', bottom: '20px', left: '20px', color: '#fff', textShadow: '2px 2px 4px #000' },
  btnPrev: { position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', padding: '1rem', borderRadius: '50%', cursor: 'pointer', zIndex: 10 },
  btnNext: { position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', padding: '1rem', borderRadius: '50%', cursor: 'pointer', zIndex: 10 },
};

export default Carousel;