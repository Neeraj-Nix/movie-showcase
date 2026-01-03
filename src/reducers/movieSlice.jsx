import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  selectedMovie: null,
};

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    initializeMovies: (state, action) => {
      state.list = action.payload;
    },
    setSelectedMovie: (state, action) => {
      state.selectedMovie = action.payload;
    },
    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
    },
  },
});

export const { initializeMovies, setSelectedMovie, clearSelectedMovie } = movieSlice.actions;
export default movieSlice.reducer;  