import MovieCard from "../components/MovieCard"
import { useState } from "react"

function Home() {

    const [searchQuery, setSearchQuery] = useState("");

    const movies = [
        { id: 1, title: "SpiderMan", release_date: "2026-july" },
        { id: 2, title: "Batman", release_date: "2025-july" },
        { id: 3, title: "IronMan", release_date: "2024-july" },
    ]

    const handleSearch = (e) => {
        e.preventDefault()
        alert("searching for: " + searchQuery)
        setSearchQuery("")

     };


    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type="text" 
                placeholder="Search for movies..." 
                className="search-input"
                value={searchQuery} 
                onChange={(e) => setSeachQuery(e.target.value)}
                />
            </form>

            <button type="submit" className="search-button">
                Search
            </button>

            <div className="movie-grid">
                {movies.map(
                    (movie) => 
                        movie.tittle.toLowerCase().startsWith(searchQuery) && (
                        <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
        </div>
    );
}

export default Home;