import IMAGES from "../../../../assets/images";
import DiceDescription from "./components/DiceDescription";

export const DICE_GAME_STATE_CONFIG = {
    gameName: "DICE",
    gameSubtitle: "Raypto Originals",
    maxWin: "9,900.00x",
    maxWinUser: "Viplove156",
    gameIcon: IMAGES.DiceCover,

    tabs: ["Big Wins", "Lucky Wins", "Challenges", "Description"],

    data: {
        "Big Wins": [
            {
                rank: 1,
                user: "Hidden",
                date: "November 13, 2024",
                bet: "0.19620900 BTC",
                multiplier: "49.5x",
                payout: "9.71734550 BTC",
            },
            {
                rank: 2,
                user: "Hidden",
                date: "November 21, 2025",
                bet: "3956289.06250240",
                multiplier: "2.00x",
                payout: "7912578.12500480",
            },
            {
                rank: 3,
                user: "Hidden",
                date: "November 13, 2025",
                bet: "1803741.57303371",
                multiplier: "2.83x",
                payout: "5104588.25128542",
            },
        ],

        "Lucky Wins": [
            {
                rank: 1,
                user: "Hidden",
                date: "November 20, 2025",
                bet: "1000.00",
                multiplier: "49.5x",
                payout: "49500.00",
            },
            {
                rank: 2,
                user: "Hidden",
                date: "November 19, 2025",
                bet: "500.00",
                multiplier: "4.95x",
                payout: "2475.00",
            },
        ],

        Challenges: [],
    },

    description: DiceDescription,
};
