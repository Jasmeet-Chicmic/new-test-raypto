import IMAGES from "../../../../assets/images";
import TowerDescription from "./components/TowerDescription";

export const TOWER_GAME_STATE_CONFIG = {
    gameName: "DRAGON TOWER",
    gameSubtitle: "Raypto Originals",
    maxWin: "10,000.00x",
    maxWinUser: "Viplove156",
    gameIcon: IMAGES.TowerCover,

    tabs: ["Big Wins", "Lucky Wins", "Challenges", "Description"],

    data: {
        "Big Wins": [
            {
                rank: 1,
                user: "Hidden",
                date: "November 13, 2024",
                bet: "0.50000000 BTC",
                multiplier: "1000x",
                payout: "500.00000000 BTC",
            },
            {
                rank: 2,
                user: "Hidden",
                date: "November 21, 2025",
                bet: "10000.00000000",
                multiplier: "50x",
                payout: "500000.00000000",
            },
            {
                rank: 3,
                user: "Hidden",
                date: "November 13, 2025",
                bet: "5000.00000000",
                multiplier: "75x",
                payout: "375000.00000000",
            },
        ],

        "Lucky Wins": [
            {
                rank: 1,
                user: "Hidden",
                date: "November 20, 2025",
                bet: "100.00",
                multiplier: "500x",
                payout: "50000.00",
            },
            {
                rank: 2,
                user: "Hidden",
                date: "November 19, 2025",
                bet: "200.00",
                multiplier: "250x",
                payout: "50000.00",
            },
        ],

        Challenges: [],
    },

    description: TowerDescription,
};
