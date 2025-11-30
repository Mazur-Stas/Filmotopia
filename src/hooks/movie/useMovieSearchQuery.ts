import { useQuery } from "@tanstack/react-query";
import { MovieService } from "@/services/movie/movie.service";

export const useSearchMovies = (query: string, page: number = 1) => {
    return useQuery({
        queryKey: ["movie-search", query, page],
        queryFn: () => MovieService.searchMovies(query, page),
        enabled: query.trim().length > 0, // НЕ робити запит якщо строка пуста
    });
};
