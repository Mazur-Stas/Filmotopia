import { useState } from "react";
import { useMovieFilterStore } from "@/store/movieFilter.store";
import { useMovieQuery } from "@/hooks/movie/useMovieQuery";
import { useSearchMovies } from "@/hooks/movie/useMovieSearchQuery.ts";
import MovieGrid from "./MovieGrid";
import SearchBarMovie from "@components/searchBar/SearchBarMovie.tsx";
import type {Movie} from "@/types/movie.type.ts";

export const MoviePage = () => {


    const [page, setPage] = useState(1);

    const { query, genre, minRating } = useMovieFilterStore();

    const searchEnabled = query.trim().length > 0;

    const { data: popular  } = useMovieQuery(page);
    const { data: searchData } = useSearchMovies(query, page);

    const movies = searchEnabled ? searchData?.results : popular;


    const filtered = movies?.filter((movie: Movie) => {
        const byGenre = genre ? movie.genres.some(g => g.name === genre) : true;
        const byRating = movie.vote_average >= minRating;
        return byGenre && byRating;
    }) || [];



    return (
        <div className="min-h-screen bg-black text-white px-6 py-8">
            <div className="container mx-auto">
            <h1 className="text-4xl font-bold mb-8">Популярні фільми</h1>

            <SearchBarMovie />

            <MovieGrid movies={filtered} />

            {/* PAGINATION */}
            {!searchEnabled && (
                <div className="flex gap-6 justify-center mt-10">
                    <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        className="px-4 py-2 bg-gray-700 rounded-md"
                    >
                        Prev
                    </button>

                    <span className="px-4 py-2 bg-gray-800 rounded-md">
                        Page {page}
                    </span>

                    <button
                        onClick={() => setPage(p => p + 1)}
                        className="px-4 py-2 bg-gray-700 rounded-md"
                    >
                        Next
                    </button>
                </div>
            )}
           </div>
        </div>
    );
};




