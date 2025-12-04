import IMAGES from "../../../../assets/images";
import KenoDescription from "./components/KenoDescription";
export const KENO_GAME_STATE_CONFIG = {
    gameName: "KENO",
    gameSubtitle: "Raypto Originals",
    maxWin: "9,900.00x",
    maxWinUser: "Viplove156",
    gameIcon: IMAGES.KenoCover,

    tabs: ["Big Wins", "Lucky Wins", "Challenges", "Description"],

    data: {
        "Big Wins": [
            {
                rank: 1,
                user: "Hidden",
                date: "November 13, 2024",
                bet: "0.19620900 BTC",
                multiplier: "350x",
                payout: "68.67315000 BTC",
            },
            {
                rank: 2,
                user: "Hidden",
                date: "November 21, 2025",
                bet: "3956289.06250240",
                multiplier: "1.50x",
                payout: "5934433.59375360",
            },
            {
                rank: 3,
                user: "Hidden",
                date: "November 13, 2025",
                bet: "1803741.57303371",
                multiplier: "2.00x",
                payout: "3607483.14606742",
            },
        ],

        "Lucky Wins": [
            {
                rank: 1,
                user: "Hidden",
                date: "November 20, 2025",
                bet: "1000.00",
                multiplier: "24.75x",
                payout: "24750.00",
            },
            {
                rank: 2,
                user: "Hidden",
                date: "November 19, 2025",
                bet: "500.00",
                multiplier: "18.50x",
                payout: "9250.00",
            },
        ],

        Challenges: [],
    },

    description: KenoDescription,
};