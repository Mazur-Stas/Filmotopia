import { useNavigate, useParams } from "react-router-dom";
import { useTvByIdQuery } from "@/hooks/tv/useTvByIdQuery.ts";
import { IMAGE_URL } from "@/config/api.config";
import type { Genre, Season } from "@/types/tv.type";

const TvShowDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: tv, isLoading } = useTvByIdQuery(id);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-black">
                <div className="animate-spin w-12 h-12 border-t-2 border-b-2 border-blue-400 rounded-full"></div>
            </div>
        );
    }

    if (!tv) {
        return (
            <div className="text-center text-white mt-20">
                <h1 className="text-3xl">Серіал не знайдено</h1>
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
                        src={`${IMAGE_URL}${tv.poster_path}`}
                        alt={tv.name}
                        className="w-full max-w-md rounded-xl shadow-lg object-cover h-[550px]"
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

                    <h1 className="text-4xl font-bold mb-4">{tv.name}</h1>

                    <p className="text-gray-300 mb-6 text-lg">{tv.overview}</p>

                    {/* GENRES */}
                    <div className="flex flex-wrap gap-3 mb-6">
                        {tv.genres?.map((g: Genre) => (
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
                            {(tv.popularity ?? 0).toFixed(1)}
                        </p>

                        <p>
                            <span className="text-white font-semibold">Рейтинг:</span>{" "}
                            {(tv.vote_average ?? 0).toFixed(1)}
                        </p>

                        <p>
                            <span className="text-white font-semibold">Прем'єра:</span>{" "}
                            {tv.release_date}
                        </p>

                        <p>
                            <span className="text-white font-semibold">Стан:</span>{" "}
                            {tv.in_production ? "Виробляється" : "Завершений"}
                        </p>
                    </div>

                    {/* SEASONS */}
                    <h2 className="text-2xl font-bold mt-10 mb-4">Сезони</h2>

                    <div className="space-y-4">
                        {tv.seasons?.map((season: Season) => (
                            <div
                                key={season.id}
                                className="bg-gray-800 p-4 rounded-lg border border-gray-700"
                            >
                                <h3 className="text-xl font-semibold">
                                    {season.name} (#{season.season_number})
                                </h3>
                                <p className="text-gray-400">
                                    Епізодів: {season.episode_count}
                                </p>
                                <p className="text-gray-500 text-sm">
                                    Дата виходу: {season.air_date}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TvShowDetails;
