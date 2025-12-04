import IMAGES from "../../../../assets/images";
import LimboDescription from "./components/LimboDescription";

export const LIMBO_GAME_STATE_CONFIG = {
    gameName: "LIMBO",
    gameSubtitle: "Raypto Originals",
    maxWin: "1,000,000.00x",
    maxWinUser: "Viplove156",
    gameIcon: IMAGES.LimboCover,

    tabs: ["Big Wins", "Lucky Wins", "Challenges", "Description"],

    data: {
        "Big Wins": [
            {
                rank: 1,
                user: "Hidden",
                date: "November 13, 2024",
                bet: "0.00100000 BTC",
                multiplier: "1000x",
                payout: "1.00000000 BTC",
            },
            {
                rank: 2,
                user: "Hidden",
                date: "November 21, 2025",
                bet: "5000.00000000",
                multiplier: "100x",
                payout: "500000.00000000",
            },
            {
                rank: 3,
                user: "Hidden",
                date: "November 13, 2025",
                bet: "2500.00000000",
                multiplier: "150x",
                payout: "375000.00000000",
            },
        ],

        "Lucky Wins": [
            {
                rank: 1,
                user: "Hidden",
                date: "November 20, 2025",
                bet: "100.00",
                multiplier: "5000x",
                payout: "500000.00",
            },
            {
                rank: 2,
                user: "Hidden",
                date: "November 19, 2025",
                bet: "50.00",
                multiplier: "1000x",
                payout: "50000.00",
            },
        ],

        Challenges: [],
    },

    description: LimboDescription,
};
