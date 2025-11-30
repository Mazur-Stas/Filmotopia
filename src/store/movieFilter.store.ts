import { create } from "zustand";

interface MovieFilterState {
    query: string;
    genre: string;
    minRating: number;

    setQuery: (q: string) => void;
    setGenre: (g: string) => void;
    setMinRating: (r: number) => void;
}

export const useMovieFilterStore = create<MovieFilterState>((set) => ({
    query: "",
    genre: "",
    minRating: 0,

    setQuery: (query) => set({ query }),
    setGenre: (genre) => set({ genre }),
    setMinRating: (minRating) => set({ minRating }),
}));
