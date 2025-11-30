import instance from "@/services/api/interseptors.api.ts";
import {getTvById, getTVList, searchTv} from "@/config/api.config.ts";

export const TvService = {
    getALl: (page: number = 1) =>
        instance({
            url: getTVList(),
            method: "GET",
            params: {page },
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3OTQxZTI1YzM3NjFhZTM2YWQ4YTcxZmZhMzZhMTJmMCIsIm5iZiI6MTc2MzU4MzU2My43OCwic3ViIjoiNjkxZTI2NGIwYzkxYTFhMjQyYzhkMjU1Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.t05HnHU8k-pdhM526-r8ffDNZobdUtKzSvyYxvwVRF0'
            }
        }),
    getById: (id: string) =>
        instance({
            url: getTvById(id),
            method: "GET"
        }),
    async searchTv(query: string, page: number = 1) {
    if (!query.trim()) return { results: [], total_pages: 0 };

    const response = await instance.get(searchTv(), {
        params: {
            query,
            page,
            include_adult: false,
            language: "en-US"
        }
    });

    return response.data;
}
};
