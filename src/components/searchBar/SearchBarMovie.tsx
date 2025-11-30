import { useMovieFilterStore } from "@/store/movieFilter.store";

const SearchBarMovie = () => {
    const { query, minRating, setQuery, setMinRating} = useMovieFilterStore();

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
            {/*<select*/}
            {/*    value={genre}*/}
            {/*    onChange={(e) => setGenre(e.target.value)}*/}
            {/*    className="p-3 rounded-lg bg-gray-900 text-white"*/}
            {/*>*/}
            {/*    <option value="">Всі жанри</option>*/}
            {/*    <option value="Action">Action</option>*/}
            {/*    <option value="Drama">Drama</option>*/}
            {/*    <option value="Comedy">Comedy</option>*/}
            {/*</select>*/}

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
