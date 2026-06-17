interface Props {
    genres: string[];
    genre: string;
    setGenre: (v: string) => void;
    sort: string;
    setSort: (v: string) => void;
    search: string;
    setSearch: (v: string) => void;
}

export default function Filters({ genres, genre, setGenre, sort, setSort, search, setSearch }: Props) {

    const searchError =
        search.length > 20
            ? "Поисковый запрос не должен превышать 20 символов"
            : "";

    return (
        <div className="filters">

            <div>
                <input
                    placeholder="Поиск по названию..."
                    value={search}
                    onChange={e => {
                        const value = e.target.value;
                        if (/^[а-яА-Яa-zA-Z0-9\s-]*$/.test(value)) {
                            setSearch(value);
                        }
                    }}
                />
                {searchError && (
                    <div className="error">{searchError}</div>
                )}
            </div>

            <select value={genre} onChange={e => setGenre(e.target.value)}>
                <option value="">Все жанры</option>
                {genres.map(g => (
                    <option key={g} value={g}>{g}</option>
                ))}
            </select>

            <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="">Сортировка</option>
                <option value="rating_desc">Рейтинг ↓</option>
                <option value="rating_asc">Рейтинг ↑</option>
                <option value="time_desc">Время игры ↓</option>
                <option value="time_asc">Время игры ↑</option>
                <option value="age_desc">Возраст ↓</option>
                <option value="age_asc">Возраст ↑</option>
            </select>

        </div>
    );
}