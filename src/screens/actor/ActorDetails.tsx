import { useParams, useNavigate } from "react-router-dom";
import { IMAGE_URL } from "@/config/api.config";
import {useActorByIdQuery} from "@/hooks/actor/useActorByIdQuery.ts";

const ActorDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: actor, isLoading } = useActorByIdQuery(id);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-black">
                <div className="animate-spin w-12 h-12 border-t-2 border-b-2 border-blue-400 rounded-full"></div>
            </div>
        );
    }

    if (!actor) {
        return (
            <div className="text-white text-center mt-20">
                <h1 className="text-3xl font-bold">Actor not found</h1>

                <button
                    onClick={() => navigate(-1)}
                    className="mt-6 px-6 py-2 bg-yellow-500 text-black rounded-lg "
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
                        src={`${IMAGE_URL}${actor.profile_path}`}
                        alt={actor.name}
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

                    <h1 className="text-4xl font-bold mb-4">{actor.name}</h1>

                    {/* Popularity */}
                    <p className="text-gray-300 text-lg mb-4">
                        Рейтинг ⭐ {(actor.popularity ?? 0).toFixed(1)}
                    </p>



                    {/* Biography */}
                    <p className="text-gray-300 text-lg whitespace-pre-line">
                        {actor.biography || "Біографія відсутня."}
                    </p>
                                    <div className="space-y-3 text-gray-300 text-lg">

                                        <p>
                                            <span className="font-semibold text-white">Birthday:</span>{" "}
                                            {actor.birthday || "Unknown"}
                                        </p>
                                        <p>
                                            <span className="font-semibold text-white">Place of birth:</span>{" "}
                                            {actor.place_of_birth || "Unknown"}
                                        </p>
                                        <p>
                                          <span className="font-semibold text-white">Popularity:</span>{" "}
                                           {(actor.popularity ?? 0).toFixed(1)}
                                      </p>
                                   </div>
                </div>
            </div>
        </div>
    );
};

export default ActorDetails;
