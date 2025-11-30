import {useQuery} from "@tanstack/react-query";
import {MovieService} from "@/services/movie/movie.service.ts";
import type {Movie} from "@/types/movie.type.ts";


export const useMovieQuery = (page: number = 1) => {
    return useQuery({
        queryKey: ["movies", page],
        queryFn: () =>
            MovieService.getALl(page)
                .then(res => res.data.results as Movie[]),
    })
}