import { Link } from "react-router-dom";
import { IMAGE_URL } from "@/config/api.config";
import type {Movie} from "@/types/movie.type";

interface MovieGridProps {
    movies: Movie[];
}

const MovieGrid = ({ movies }: MovieGridProps) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {movies?.map((movie) => (
                <div
                    key={movie.id}
                    className="bg-[#1c1c1c] border-gray-700 rounded-xl shadow-lg p-5 flex gap-5 hover:-translate-y-2 transition-all duration-300 w-120"
                >
                    {/* LEFT IMAGE */}
                    <img
                        src={`${IMAGE_URL}${movie.poster_path}`}
                        alt={movie.title}
                        className="w-40 h-60 object-cover rounded-lg shadow-md"
                    />

                    {/* RIGHT CONTENT */}
                    <div className="flex flex-col justify-between text-white w-full">

                        {/* TITLE */}
                        <div>
                            <h2 className="text-2xl font-semibold mb-1">
                                {movie.title}
                            </h2>

                            {/* POPULARITY */}
                            <p className="text-gray-400 text-sm mb-3">
                                Рейтенг ⭐ {(movie.vote_average ?? 0).toFixed(1)}
                            </p>

                            {/* GENRES */}
                            <div className="flex flex-wrap gap-2 mb-3">
                                {movie.genres?.map(g => (
                                    <span
                                        key={g.id}
                                        className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-md border border-gray-700"
                                    >
                                                {g.name}
                                            </span>
                                ))}
                            </div>

                            {/* OVERVIEW */}
                            <p className="text-gray-400 text-sm line-clamp-4">
                                {movie.overview}
                            </p>
                        </div>

                        {/* VIEW BUTTON */}
                        <div className="flex justify-end mt-4">
                            <Link
                                to={`/movie/${movie.id}`}
                                className="bg-yellow-500 text-black text-center px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition"
                            >
                                View →
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MovieGrid;
