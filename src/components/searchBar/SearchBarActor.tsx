import { useActorFilterStore } from "@/store/actorFilter.store.ts";

const SearchBarMovie = () => {
    const { query, minRating, setQuery, setMinRating } = useActorFilterStore();

    return (
        <div className="flex gap-4 mb-8">
            {/* SEARCH */}
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="p-3 rounded-lg bg-gray-900 text-white w-80"
                placeholder="Пошук..."
            />

            {/* GENRE */}


            {/* MIN RATING */}
            <input
                type="number"
                min={0}
                max={10}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="p-3 rounded-lg bg-gray-900 text-white w-20"
                placeholder="Мін. рейтинг"
            />
        </div>
    );
};

export default SearchBarMovie;
