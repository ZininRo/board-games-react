import { useEffect, useState } from "react";
import { getGames } from "./api/gamesApi";
import type { Game } from "./types/Game";
import GameGrid from "./components/GameGrid";
import Filters from "./components/Filters";

function App() {
    
    const [games, setGames] = useState<Game[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("");
    const [sort, setSort] = useState("");

    useEffect(() => {
        getGames()
            .then(data => setGames(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const genres = [...new Set(games.map(g => g.genre))].sort();

    let filtered = [...games];

    if (genre) {
        filtered = filtered.filter(g => g.genre === genre);
    }

    if (search) {
        filtered = filtered.filter(g =>
            g.name.toLowerCase().includes(search.toLowerCase())
        );
    }

    switch (sort) {
        case "rating_desc": filtered.sort((a, b) => b.rating - a.rating); break;
        case "rating_asc":  filtered.sort((a, b) => a.rating - b.rating); break;
        case "time_desc":   filtered.sort((a, b) => b.time - a.time);     break;
        case "time_asc":    filtered.sort((a, b) => a.time - b.time);     break;
        case "age_desc":    filtered.sort((a, b) => b.age - a.age);       break;
        case "age_asc":     filtered.sort((a, b) => a.age - b.age);       break;
    }

    if (loading) {
        return (
            <div className="container">
                <h1 className="title">🎲 Настольные игры</h1>
                <div className="empty">
                    <h2>⏳ Загрузка...</h2>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <h1 className="title">🎲 Настольные игры</h1>
                <div className="empty">
                    <h2>❌ Ошибка</h2>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <h1 className="title">🎲 Настольные игры</h1>

            <Filters
                genres={genres}
                genre={genre}
                setGenre={setGenre}
                sort={sort}
                setSort={setSort}
                search={search}
                setSearch={setSearch}
            />

            <GameGrid games={filtered} />
        </div>
    );
}

export default App;