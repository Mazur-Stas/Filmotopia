import { create } from "zustand";

interface TvFilterState {
    query: string;
    genre: string;
    minRating: number;

    setQuery: (q: string) => void;
    setGenre: (g: string) => void;
    setMinRating: (r: number) => void;
}

export const useTvFilterStore = create<TvFilterState>((set) => ({
    query: "",
    genre: "",
    minRating: 0,

    setQuery: (query) => set({ query }),
    setGenre: (genre) => set({ genre }),
    setMinRating: (minRating) => set({ minRating }),
}));
