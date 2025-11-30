import {useQuery} from "@tanstack/react-query";
import {TvService} from "@/services/tv/tv.service.ts";
import {type Tv} from "@/types/tv.type.ts";


export const useTvQuery = (page: number = 1) => {
    return useQuery({
        queryKey: ["tv", page],
        queryFn: () =>
            TvService.getALl(page)
                .then(res => res.data.results as Tv[]),
    })
}