import { useState } from "react";
import type { Game } from "../types/Game";
import GameCard from "./GameCard";
import GameModal from "./GameModal";

interface Props {
    games: Game[];
}

export default function GameGrid({ games }: Props) {
    const [selected, setSelected] = useState<Game | null>(null);

    if (games.length === 0) {
        return (
            <div className="empty">
                <h2>🔍 Игры не найдены</h2>
                <p>Попробуйте изменить фильтры</p>
            </div>
        );
    }

    return (
        <>
            <div className="game-grid">
                {games.map((game) => (
                    <GameCard
                        key={game.id}
                        game={game}
                        onClick={setSelected}
                    />
                ))}
            </div>

            {selected && (
                <GameModal
                    game={selected}
                    onClose={() => setSelected(null)}
                />
            )}
        </>
    );
}