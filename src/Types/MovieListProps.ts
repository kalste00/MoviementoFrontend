import type { Movie } from './Movie';
import type { User } from './User';

export type MovieListProps = {
  inputValue: string;
  setInputValue: (value: string) => void;
  user: User | null;
  movies: Movie[];
  clearMovies: () => void;
  addToList: (title: string) => void;
  removeMovie: (id: number) => void;
  addReview: (id: number, value: string) => void;
  toggleWatched: (id: number) => void;
  updateRating: (id: number, rating: number) => void;
};