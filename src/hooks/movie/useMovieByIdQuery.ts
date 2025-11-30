import { useQuery } from "@tanstack/react-query";
import { MovieService } from "@/services/movie/movie.service";
import type {Movie} from "@/types/movie.type.ts";

export const useMovieByIdQuery = (id?: string ) => {
    return useQuery({
        queryKey: ["movie", id],
        queryFn: () => MovieService.getById(id!)
            .then(res => res.data as Movie),
        enabled: !!id
    });
};
