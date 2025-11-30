import { useQuery } from "@tanstack/react-query";
import { TvService } from "@/services/tv/tv.service.ts";
import {type Tv} from "@/types/tv.type.ts";

export const useTvByIdQuery = (id?: string ) => {
    return useQuery({
        queryKey: ["tv", id],
        queryFn: () => TvService.getById(id!)
            .then(res => res.data as Tv),
        enabled: !!id
    });
};
