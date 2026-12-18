import '../App.css';
import FirstWelcome from './FrontPage';
import MoviePage from './MoviesPage';
import LoginPage from './LoginPage';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useMovies } from '../Hooks/useMovies';
import { useUser } from '../Hooks/useUser';
import {MovieDetails} from './MovieDetails';

function App() {
  const {
    movies,
    inputValue,
    setInputValue,
    addToList,
    removeMovie,
    toggleWatched,
    updateRating,
    clearMovies,
    addReview,
  } = useMovies();

  const { user } = useUser();
  
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: '20px' }}>
        <Link style={{ marginRight: '10px' }} to="/">
          FrontPage
        </Link>
        <Link to="/movies">Movies</Link>
        <Link style={{ marginLeft: '10px' }} to="/login">
          Login
        </Link>
      </nav>

      <Routes>
        
        <Route path="/" element={<FirstWelcome />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/movies"
          element={
            <MoviePage
              inputValue={inputValue}
              setInputValue={setInputValue}
              movies={movies}
              user={user}
              addToList={addToList}
              removeMovie={removeMovie}
              toggleWatched={toggleWatched}
              updateRating={updateRating}
              clearMovies={clearMovies}
              addReview={addReview}
            />
          }
        />
        <Route path="/movies/:id" element={<MovieDetails 
              inputValue={inputValue}
              setInputValue={setInputValue}
              movies={movies}
              user={user}
              addToList={addToList}
              removeMovie={removeMovie}
              toggleWatched={toggleWatched}
              updateRating={updateRating}
              clearMovies={clearMovies}
              addReview={addReview}
          />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;