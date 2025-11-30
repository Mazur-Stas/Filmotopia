import { useQuery } from "@tanstack/react-query";
import { TvService } from "@/services/tv/tv.service.ts";

export const useSearchTv = (query: string, page: number = 1) => {
    return useQuery({
        queryKey: ["movie-search", query, page],
        queryFn: () => TvService.searchTv(query, page),
        enabled: query.trim().length > 0, // НЕ робити запит якщо строка пуста
    });
};
