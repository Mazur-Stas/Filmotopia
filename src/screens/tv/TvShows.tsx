import { useTvQuery } from "@/hooks/tv/useTvQuery";
import { useState } from "react";
import TvGrid from "@/screens/tv/TvGrid.tsx";
import {useTvFilterStore} from "@/store/tvFilter.store.ts";
import {useSearchTv} from "@/hooks/tv/useTvSearchQuery.ts";
import type {Tv} from "@/types/tv.type.ts";
import SearchBarTv from "@components/searchBar/SearchBarTv.tsx";


const TvShows = () => {
    const [page, setPage] = useState(1);

    const { query, genre, minRating } = useTvFilterStore();

    const searchEnabled = query.trim().length > 0;

    const { data: popular  } = useTvQuery(page);
    const { data: searchData } = useSearchTv(query, page);

    const movies = searchEnabled ? searchData?.results : popular;
    // const isLoading = searchEnabled ? loadingSearch : loadingPopular;


    const filtered = movies?.filter((tv: Tv) => {
        const matchGenre = genre ? tv.genres?.some(g => g.name === genre) : true;
        const matchRating = tv.vote_average >= minRating;
        return matchGenre && matchRating;
    }) || [];

    // if (isLoading) {
    //     return (
    //         <div className="flex justify-center items-center min-h-screen bg-black">
    //              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-400" />
    //          </div>
    //     );
    //  }

    return (
        <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 py-10 px-4">
            <div className="container mx-auto">

                <h1 className="text-4xl font-extrabold text-white mb-10 tracking-wide">
                    Популярні серіали
                </h1>

                <SearchBarTv/>

                {/* MOVIE GRID */}
                <TvGrid tvs={filtered}/>

                {/* PAGINATION */}
                <div className="flex justify-center items-center gap-6 mt-10">
                    <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="px-5 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition disabled:opacity-30"
                    >
                        Previous
                    </button>

                    <span className="text-white text-xl font-semibold bg-gray-800 px-5 py-2 rounded">
                        Page {page}
                    </span>

                    <button
                        onClick={() => setPage(p => p + 1)}
                        className="px-5 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
                    >
                        Next
                    </button>
                </div>

            </div>
        </div>
    );
};

export default TvShows;
