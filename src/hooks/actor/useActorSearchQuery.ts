import { useQuery } from "@tanstack/react-query";
import { ActorService } from "@/services/actor/actor.service.ts";

export const useSearchActor = (query: string, page: number = 1) => {
    return useQuery({
        queryKey: ["movie-search", query, page],
        queryFn: () => ActorService.searchActors(query, page),
        enabled: query.trim().length > 0, // НЕ робити запит якщо строка пуста
    });
};
