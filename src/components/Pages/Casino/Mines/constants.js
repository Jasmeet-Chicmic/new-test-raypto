import IMAGES from "../../../../assets/images";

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

  description: {
    tags: ["Edge: 1.00%", "Mines", "Provably Fair", "Raypto Originals"],
    title:"Mines",
    paragraphs: [
      "Mines is a flagship Raypto Original casino game that combines fast-paced gameplay with straightforward betting mechanics, allowing players to wager Bitcoin and other supported cryptocurrencies with ease.",
      "Enhance your gambling experience through an extensive range of customizable settings designed for both manual single-round play and automated betting modes.",
      "With a wide selection of configuration options available, Mines is built to suit every style of crypto casino player — from beginners exploring strategies to seasoned bettors chasing big wins.",
      "Unlike classic dice games like Craps or Sic Bo, Mines on Raypto.com offers a virtual blend of luck and strategy that’s incredibly simple to understand and instantly engaging.",
      "As one of the most exciting mining-themed betting games online, Mines delivers unlimited possibilities, providing players with versatile betting tools to manage their bankroll, develop mine-based strategies, and level up their gameplay."
    ],
  },
};
