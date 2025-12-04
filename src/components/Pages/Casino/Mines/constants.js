import IMAGES from "../../../../assets/images";
import MinesDescription from "./components/MinesDescription";

export const TOTAL_TILES = 25;

export const GAME_STATUS = {
  READY: "READY",
  LIVE: "LIVE",
};

// Backend game status constants
export const BACKEND_GAME_STATUS = {
  IN_PROGRESS: 1,
  FINISHED: 2,
};

export const ON_WIN_ACTIONS = {
  RESET: 1,
  INCREASE: 2,
};

export const ON_LOSS_ACTIONS = {
  RESET: 1,
  INCREASE: 2,
};

export const GAME_RESULT = {
  LOSS: 1,
  CASHED_OUT: 2,
};

export const AUTO_GAME_STATUS = {
  PENDING: 1,
  IN_PROGRESS: 2,
  FINISHED: 3,
  STOPPED: 4,
  WALLET_RAN_OUT: 5,
};

export const MINE_OBJECT = {
  HIDDEN: 0,
  GEM: 1,
  BOMB: 2,
};

export const REVEAL_ANIMATION_TYPE = {
  ONE_BY_ONE: "oneByOne",
  REVEAL_ALL: "revealAll",
};

// Socket event names
export const SOCKET_EVENTS = {
  // Emit events
  MINES_START_MANUAL: "minesStartManual",
  MINES_FLIP_CELL: "minesFlipCell",
  MINES_GAME_CASHED_OUT: "minesGameCashedOut",
  MINES_START_AUTO: "minesStartAuto",
  MINES_AUTO_GAME_STOPPED: "minesAutoGameStopped",
  MINES_AUTO_GAME_ROUND_COMPLETE: "autoGameRoundComplete",
  
  // Listen events
  MINES_GAME_FINISHED: "minesGameFinished",
  MINES_AUTO_GAME_UPDATED: "minesAutoGameUpdated",
  USER_GAME_FINISHED: "userGameFinished",
};

// MINES_GAME_STATE_CONFIG.ts

export const MINES_GAME_STATE_CONFIG = {
  gameName: "Mines",
  gameSubtitle: "Raypto Originals",
  maxWin: "9,900.00x",
  maxWinUser: "Viplove156",
  gameIcon: IMAGES.MinesCover,

  tabs: ["Big Wins", "Lucky Wins", "Challenges", "Description"],

  data: {
    "Big Wins": [
      {
        rank: 1,
        user: "Hidden",
        date: "November 21, 2025",
        bet: "3956289.06250240",
        multiplier: "1.50x",
        payout: "5934433.59375360",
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

  description: MinesDescription,
};
