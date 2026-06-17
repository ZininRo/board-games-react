import { useEffect } from "react";
import type { Game } from "../types/Game";
import { getFallbackImage, getRatingClass } from "../utils/gameUtils";

interface Props {
    game: Game;
    onClose: () => void;
}

export default function GameModal({ game, onClose }: Props) {
    const imageSrc = game.image || getFallbackImage(game.name);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <button className="modal__close" onClick={onClose} aria-label="Закрыть">
                    ✕
                </button>

                <div className="modal__img-wrapper">
                    <img
                        src={imageSrc}
                        alt={game.name}
                        className="modal__img"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = getFallbackImage(game.name);
                        }}
                    />
                </div>

                <div className="modal__body">
                    <div className="modal__header">
                        <h2 className="modal__title">{game.name}</h2>
                        <span className={getRatingClass(game.rating) + " modal__rating"}>
                            ⭐ {game.rating}
                        </span>
                    </div>

                    <span className="genre">{game.genre}</span>

                    <div className="modal__stats">
                        <div className="modal__stat">
                            <span className="modal__stat-label">Игроки</span>
                            <span className="modal__stat-value">👥 {game.players} чел.</span>
                        </div>
                        <div className="modal__stat">
                            <span className="modal__stat-label">Время партии</span>
                            <span className="modal__stat-value">⏱ {game.time} мин.</span>
                        </div>
                        <div className="modal__stat">
                            <span className="modal__stat-label">Возраст</span>
                            <span className="modal__stat-value">🔞 {game.age}+</span>
                        </div>
                        <div className="modal__stat">
                            <span className="modal__stat-label">Рейтинг</span>
                            <span className="modal__stat-value">{game.rating}</span>
                        </div>
                    </div>

                    <div className="modal__price">
                        {game.price.toLocaleString("ru-RU")} ₽
                    </div>
                </div>
            </div>
        </div>
    );
}