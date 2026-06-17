import type { Game } from "../types/Game";
import { getFallbackImage, getRatingClass } from "../utils/gameUtils";


interface Props {
    game: Game;
    onClick: (game: Game) => void;
}

export default function GameCard({ game, onClick }: Props) {
    const imageSrc = game.image || getFallbackImage(game.name);

    return (
        <div className="game-card" onClick={() => onClick(game)}>
            <div className="game-card__img-wrapper">
                <img
                    src={imageSrc}
                    alt={game.name}
                    className="game-card__img"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = getFallbackImage(game.name);
                    }}
                />
            </div>
            <div className="game-card__body">
                <h3 className="game-card__name">{game.name}</h3>
                <span className={getRatingClass(game.rating) + " game-card__rating"}>
                    ⭐ {game.rating}
                </span>
            </div>
        </div>
    );
}