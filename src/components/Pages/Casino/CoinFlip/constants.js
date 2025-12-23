import IMAGES from "../../../../assets/images";
import CoinFlipDescription from "./components/CoinFlipDescription";

export const COIN_FLIP_GAME_STATE_CONFIG = {
 gameName: "FLIP",
 gameSubtitle: "Raypto Originals",
 maxWin: "1,027,604.48x",
 maxWinUser: "CryptoKing",
 gameIcon: IMAGES.CoinFlipCover,

 tabs: ["Big Wins", "Lucky Wins", "Challenges", "Description"],

 data: {
  "Big Wins": [
   {
    rank: 1,
    user: "Hidden",
    date: "12/20/25",
    bet: "50",
    multiplier: "128.00x",
    payout: "6400",
   },
   {
    rank: 2,
    user: "Hidden",
    date: "12/19/25",
    bet: "25",
    multiplier: "64.00x",
    payout: "1600",
   },
   {
    rank: 3,
    user: "Hidden",
    date: "12/18/25",
    bet: "100",
    multiplier: "32.00x",
    payout: "3200",
   },
  ],

  "Lucky Wins": [
   {
    rank: 1,
    user: "Hidden",
    date: "12/20/25",
    bet: "1",
    multiplier: "512.00x",
    payout: "512",
   },
   {
    rank: 2,
    user: "Hidden",
    date: "12/19/25",
    bet: "2",
    multiplier: "256.00x",
    payout: "512",
   },
  ],

  Challenges: [],
 },

 description: CoinFlipDescription,
};

// Coin sides - matches backend FLIP_TYPE
export const COIN_SIDE = {
 HEADS: 1,
 TAILS: 2,
};

// Max number of flips in auto mode
export const MAX_FLIPS = 20;

// Base multiplier for single coin flip (from backend)
export const BASE_MULTIPLIER = 1.5;

// Win chance for 50/50 flip
export const WIN_CHANCE = 50;

// Socket event names
export const SOCKET_EVENTS = {
 // Emit events
 FLIP_START_MANUAL: "flipStartManual",
 FLIP_START_AUTO: "flipStartAuto",
 FLIP_PLAY: "flipPlay",
 FLIP_GAME_CASHED_OUT: "flipGameCashedOut",
 FLIP_AUTO_GAME_STOPPED: "flipAutoGameStopped",
 // Listen events
 FLIP_GAME_FINISHED: "flipGameFinished",
 FLIP_AUTO_GAME_UPDATED: "flipAutoGameUpdated",
};

// On Win/Loss actions
export const ON_WIN_ACTIONS = {
 RESET: 1,
 INCREASE: 2,
};

export const ON_LOSS_ACTIONS = {
 RESET: 1,
 INCREASE: 2,
};

// Auto game status (from backend)
export const AUTO_GAME_STATUS = {
 PENDING: 1,
 IN_PROGRESS: 2,
 FINISHED: 3,
 STOPPED: 4,
 WALLET_RAN_OUT: 5,
 BET_AMOUNT_EXCEEDED: 6,
 PROFIT_AMOUNT_EXCEEDED: 7,
};

// Game result (from backend)
export const GAME_RESULT = {
 LOSS: 1,
 CASHED_OUT: 2,
};

// Game status
export const GAME_STATUS = {
 IN_PROGRESS: 1,
 FINISHED: 2,
};

// Flip options for auto mode dropdown
export const FLIP_OPTIONS = [
 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

// Calculate multiplier based on number of correct predictions
export const calculateMultiplier = (correctFlips) => {
 if (correctFlips <= 0) return 0;
 return Math.pow(BASE_MULTIPLIER, correctFlips);
};

// Calculate win chance based on number of flips
export const calculateWinChance = (numFlips) => {
 return Math.pow(0.5, numFlips) * 100;
};
