import { Link, NavLink } from "react-router-dom";
//import { useState } from "react";

const Header = () => {
    //const [search, setSearch] = useState("");

    return (
        <>
        <header className="fixed top-0 left-0 w-full z-50 h-20 bg-black/90 backdrop-blur-md shadow-lg ">
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">

                {/* LOGO */}
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-yellow-400 text-2xl font-extrabold tracking-wide">
                        FILMOTOPIA
                    </span>
                </Link>

                {/* NAVIGATION */}
                <nav className="hidden md:flex gap-10 text-white font-medium pr-[60px]">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `hover:text-yellow-400 transition ${isActive ? "text-yellow-400" : ""}`
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/movies"
                        className={({ isActive }) =>
                            `hover:text-yellow-400 transition ${isActive ? "text-yellow-400" : ""}`
                        }
                    >
                        Movies
                    </NavLink>

                    <NavLink
                        to="/tv"
                        className={({ isActive }) =>
                            `hover:text-yellow-400 transition ${isActive ? "text-yellow-400" : ""}`
                        }
                    >
                        Series
                    </NavLink>

                    <NavLink
                        to="/person"
                        className={({ isActive }) =>
                            `hover:text-yellow-400 transition ${isActive ? "text-yellow-400" : ""}`
                        }
                    >
                        Actors
                    </NavLink>
                </nav>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-4">

                    {/* SEARCH */}
                    {/*<input*/}
                    {/*    type="text"*/}
                    {/*    placeholder="Search..."*/}
                    {/*    value={search}*/}
                    {/*    onChange={(e) => setSearch(e.target.value)}*/}
                    {/*    className="hidden md:block px-3 py-1.5 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-yellow-400 outline-none transition w-48"*/}
                    {/*/>*/}



                    {/* ABOUT BUTTON */}
                    <Link
                        to="/about"
                        className="px-4 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
                    >
                        About
                    </Link>
                </div>
            </div>
        </header>
            <div className="h-20"/>
        </>
    );
};

export default Header;
