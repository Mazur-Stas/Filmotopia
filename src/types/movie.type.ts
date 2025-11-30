export interface Movie{
    id: number;
    title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    vote_average: number;
    release_date: string;

    genre_id: number[];
    genres: Array<Genre>;


}



export interface Genre {
    id: number;
    name: string;
}