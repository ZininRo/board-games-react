import axios from "axios";
import type { Game } from "../types/Game";

const API = "https://2b1b2136e9d36d5e.mokky.dev/games";

export const getGames = async (): Promise<Game[]> => {
    try {
        const response = await axios.get<Game[]>(API);
        return response.data;
    } catch (error) {
        console.error("Ошибка при получении списка игр:", error);
        throw new Error("Не удалось загрузить данные. Попробуйте позже.");
    }
};