export const MOVIE_URL = "https://api.themoviedb.org/3";
 export const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

export const getMovieList = () => `/movie/popular`;
export const getMovieById = (id: string) => `/movie/${id}`;
export const searchMovie = () =>  "/search/movie";
export const getGenreList = () => `/genre/movie/list`;

export const getTVList = () => `/tv/popular`;
export const getTvById = (id: string) => `/tv/${id}`;
export const searchTv = () =>  "/search/tv";

export const getActorList = () => `/person/popular`;
export const getActorById = (id: string) => `/person/${id}`;
export const searchActor = () =>  "/search/person";