import {Route, type RouteObject, Routes} from "react-router"
import {RouterEnum} from "@/config/Router.Enum.ts";
import {MoviePage} from "@/screens/movie/Movie.tsx";
import MovieDetails from "@/screens/movie/MovieDetails.tsx";
import Providers from "@/providers/Provider.tsx";
import Main from "@/screens/main/Main.tsx";
import TvShows from "@/screens/tv/TvShows.tsx";
import TvShowDetails from "@/screens/tv/TvShowsDetails.tsx";
import Actor from "@/screens/actor/Actor.tsx";
import ActorDetails from "@/screens/actor/ActorDetails.tsx";
import Header from "@components/laylout/Header.tsx";

export default function App() {

    const routes: Array<RouteObject> = [
        {path: RouterEnum.MAIN, element: <Main/>},
        {path: RouterEnum.MOVIES, element: <MoviePage/>},
        {path: RouterEnum.MOVIE_DETAILS ,element: <MovieDetails/>},
        {path: RouterEnum.TV, element: <TvShows/>},
        {path: RouterEnum.TV_DETAILS ,element: <TvShowDetails/>},
        {path: RouterEnum.ACTOR, element: <Actor/>},
        {path: RouterEnum.ACTOR_DETAILS ,element: <ActorDetails/>},
    ]

    return (
        <Providers>
            <Header/>
            <Routes>
                {routes.map((route, index) => (
                    <Route key={index} path={route.path} element={route.element}/>
                ))}
            </Routes>

        </Providers>
    )
}