export const RouterEnum = {
    MAIN: "/",
    MOVIES: '/movies',
    MOVIE_DETAILS: '/movie/:id',
    TV: '/tv',
    TV_DETAILS: '/tv/:id',
    ACTOR: '/person',
    ACTOR_DETAILS: '/person/:id',
}

export type RouterEnum = typeof RouterEnum[keyof typeof RouterEnum];