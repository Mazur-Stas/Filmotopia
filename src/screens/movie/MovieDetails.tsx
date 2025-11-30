import { useNavigate, useParams } from "react-router-dom";
import { useMovieByIdQuery } from "@/hooks/movie/useMovieByIdQuery";
import { IMAGE_URL } from "@/config/api.config";
import type {Genre} from "@/types/movie.type.ts";

const MovieDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: movie, isLoading } = useMovieByIdQuery(id);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-black">
                <div className="animate-spin w-12 h-12 border-t-2 border-b-2 border-blue-400 rounded-full"></div>
            </div>
        );
    }

    if (!movie) {
        return (
            <div className="text-center text-white mt-20">
                <h1 className="text-3xl">Фільм не знайдено</h1>
                <button
                    onClick={() => navigate(-1)}
                    className="mt-4 px-6 py-2 bg-yellow-500 text-black rounded-lg"
                >
                    Back
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-black to-gray-950 text-white py-10 px-4">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* POSTER */}
                <div className="flex justify-center">
                    <img
                        src={`${IMAGE_URL}${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full max-w-md rounded-xl shadow-lg"
                    />
                </div>

                {/* INFO */}
                <div>
                    <button
                        onClick={() => navigate(-1)}
                        className="mb-6 px-6 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400"
                    >
                         Back
                    </button>

                    <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>

                    <p className="text-gray-300 mb-6 text-lg">{movie.overview}</p>

                    {/* GENRES */}
                    <div className="flex flex-wrap gap-3 mb-6">
                        {movie.genres?.map((g: Genre) => (
                            <span
                                key={g.id}
                                className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full border border-gray-700 text-sm"
                            >
                                {g.name}
                            </span>
                        ))}
                    </div>

                    {/* INFO BLOCK */}
                    <div className="space-y-2 text-gray-300 text-lg">
                        <p>
                            <span className="text-white font-semibold">Популярність:</span>{" "}
                            {(movie.popularity ?? 0).toFixed(1)}
                        </p>

                        <p>
                            <span className="text-white font-semibold">Рейтинг:</span>{" "}
                            {(movie.vote_average ?? 0).toFixed(1)}
                        </p>

                        <p>
                            <span className="text-white font-semibold">Дата релізу:</span>{" "}
                            {movie.release_date}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
