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
        date: "11/21/25",
        bet: "10",
        multiplier: "1.50x",
        payout: "15",
      },
      {
        rank: 2,
        user: "Hidden",
        date: "11/21/25",
        bet: "8",
        multiplier: "1.50x",
        payout: "12",
      },
      {
        rank: 3,
        user: "Hidden",
        date: "11/13/25",
        bet: "5",
        multiplier: "2.00x",
        payout: "10",
      },
    ],

    "Lucky Wins": [
      {
        rank: 1,
        user: "Hidden",
        date: "11/20/25",
        bet: "1",
        multiplier: "24.75x",
        payout: "24.75",
      },
      {
        rank: 2,
        user: "Hidden",
        date: "11/19/25",
        bet: "2",
        multiplier: "18.50x",
        payout: "37",
      },
    ],

    Challenges: [],
  },

    description: KenoDescription,
};