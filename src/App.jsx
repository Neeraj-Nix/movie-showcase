import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { initializeMovies, clearSelectedMovie } from './reducers/movieSlice';
import Header from './components/Header';
import Carousel from './components/Carousel';
import MovieCard from './components/MovieCard';
import MovieDetails from './components/MovieDetails';
import './App.css';

const App = () => {
  const dispatch = useDispatch();
  const { list, selectedMovie } = useSelector((state) => state.movies);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          'https://api.themoviedb.org/3/movie/popular?api_key=e366d974f73ae203397850eadc7bce1f'
        );
        dispatch(initializeMovies(response.data.results));
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, [dispatch]);

  const handleCloseModal = () => {
    dispatch(clearSelectedMovie());
  };

  return (
    <div className="app">
      <Header />
      
      <main className="container">
        {selectedMovie ? (
          <MovieDetails movieId={selectedMovie} onClose={handleCloseModal} />
        ) : (
          <>
            <Carousel items={list} />
            <section id="movies-section" className="grid-section">
              <h2 className="section-title">Popular Movies</h2>
              <div className="movie-grid">
                {list.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default App;