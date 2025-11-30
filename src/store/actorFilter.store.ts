import { create } from "zustand";

interface ActorFilterStore {
    query: string;
    minRating: number;

    setQuery: (q: string) => void;
    setMinRating: (r: number) => void;
}

export const useActorFilterStore = create<ActorFilterStore>((set) => ({
    query: "",
    minRating: 0,

    setQuery: (query) => set({ query }),
    setMinRating: (minRating) => set({ minRating }),
}));
