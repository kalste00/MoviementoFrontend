import type { User } from "./User";
import type { Movie } from "./Movie";

export type UserProp = {
    user: User | null;
    movies: Movie[];
    registerUser(name: string, email: string, password: string): void;
    login(name: string, email: string, password: string): void;
}