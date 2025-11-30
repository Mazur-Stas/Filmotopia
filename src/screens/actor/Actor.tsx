import { useState } from "react";
import SearchBarActor from "@components/searchBar/SearchBarActor.tsx";
import ActorGrid from "@/screens/actor/ActorGrid.tsx";
import {useActorFilterStore} from "@/store/actorFilter.store.ts";
import type {Person} from "@/types/actor.type.ts";
import {useActorQuery} from "@/hooks/actor/useActorQuery.ts";
import {useSearchActor} from "@/hooks/actor/useActorSearchQuery.ts";



const Actors = () => {
    const [page, setPage] = useState(1);
    const { query, minRating } = useActorFilterStore();

    const searchEnabled = query.trim().length > 0;

    const { data: popular  } = useActorQuery(page);
    const { data: searchData } = useSearchActor(query, page);

    const actors = searchEnabled ? searchData?.results : popular;
    // const isLoading = searchEnabled ? loadingSearch : loadingPopular;


    const filtered = actors?.filter((actor: Person) => {
        const matchRating = actor.popularity >= minRating;
        return  matchRating;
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
                    Популярні актори
                </h1>

                <SearchBarActor/>

                <ActorGrid actors={filtered}/>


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

export default Actors;

