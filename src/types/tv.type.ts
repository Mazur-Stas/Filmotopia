export interface Tv {
    id: number;
    in_production: boolean;
    name: string;
    popularity: number;
    overview: string;
    release_date: string;
    vote_average: number;
    poster_path: string;
    genres: Array<Genre>;
    seasons: Array<Season>;
}




export interface Genre {
    id: number;
    name: string;
}

export interface Season {
    id: number;
    air_date: string;
    name: string;
    episode_count: number;
    season_number: number;
}