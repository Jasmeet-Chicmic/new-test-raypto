

export const TOAST_CONFIG = {
    TOAST_LIMIT :3,
    TOAST_IDS:{
        PLACE_BET_ERROR: 'placeBetError',
        LOGIN_REQUIRED: 'loginRequired',
    },
    TOAST_MESSAGES:{
        PLACE_BET_ERROR: "Please place a bet first",
        LOGIN_REQUIRED: "Please login first",
        SOMETHING_WENT_WRONG: "Something went wrong, please refresh the page",
    }
}

export const NUMBER_OF_CASINO_GAMES_ENABLED = 5;

/**
 * Game UI Text Constants
 * Centralized constants for button labels and common text across all casino games
 */
export const GAME_STRINGS = {
    // Button Labels
    BUTTONS: {
        // Manual Mode
        PLACE_BET: "Place Bet",
        CASHOUT: "Cashout",
        RESET: "Reset",
        
        // Auto Mode
        START_AUTOBET: "Start Autobet",
        STOP_AUTOBET: "Stop Autobet",
        
        // Common Actions
        BET: "Bet",
        PLAY: "Play",
        NEXT: "Next",
    },
    
    // Tab Labels
    TABS: {
        MANUAL: "Manual",
        AUTO: "Auto",
    },
    
    // Common Labels
    LABELS: {
        BET_AMOUNT: "Bet Amount",
        NUMBER_OF_BETS: "Number of Bets",
        ON_WIN: "On Win",
        ON_LOSS: "On Loss",
        STOP_ON_PROFIT: "Stop on Profit",
        STOP_ON_LOSS: "Stop on Loss",
        DIFFICULTY: "Difficulty",
        MAX_WIN: "Max Win",
        PROFIT: "Profit",
        LOSS: "Loss",
        INCREASE_BY: "Increase by",
        RESET_TO_BASE: "Reset to base",
    },
    
    // Difficulty Levels
    DIFFICULTY: {
        EASY: "Easy",
        MEDIUM: "Medium",
        NORMAL: "Normal",
        HARD: "Hard",
    },
    
    // Toast Messages
    MESSAGES: {
        // Success
        AUTO_BETTING_COMPLETED: "Auto betting completed",
        WIN: "You won!",
        
        // Errors
        INVALID_WAGER: "Enter a valid wager.",
        INSUFFICIENT_BALANCE: "Insufficient balance.",
        SOCKET_NOT_AVAILABLE: "Socket connection not available",
        GAME_FAILED: "Game failed",
        SELECTION_FAILED: "Selection failed",
        CASHOUT_FAILED: "Cashout failed",
        
        // Warnings
        INSUFFICIENT_BALANCE_AUTO: "Insufficient balance to continue auto betting",
    },
};

export const GAME_TYPES = {
  MINES: 1,
    KENO: 2,
    DICE: 3,
    LIMBO: 4,
    DRAGON_TOWER: 5,
    CASES: 6,
    WHEEL: 7,
    FLIP: 8,
    ROCK_PAPER_SCISSORS: 9,
    SLIDE: 10
};
export const GAMES_NAMES = {
    MINES: "Mines",
    KENO: "Keno",
    DICE: "Dice",
    LIMBO: "Limbo",
    DRAGON_TOWER: "Dragon Tower",
    CASES: "Cases",
    WHEEL: "Wheel",
    FLIP: "Flip",
    ROCK_PAPER_SCISSORS: "Rock Paper Scissors",
    SLIDE: "Slide"
};


export const BET_FILTERS = {
    MY_BETS: "MY BETS",
    ALL_BETS: "ALL BETS",
    BIG_WINS: "BIG WINS",
};

// Socket Events for Bet Table
export const SOCKET_EVENTS = {
    // Listen events
    USER_GAME_FINISHED: "userGameFinished", // For MY BETS
    GAME_FINISHED: "gameFinished", // For ALL BETS and BIG WINS
    WALLET_UPDATED: "walletUpdated", // For real-time wallet balance updates
    
    // Emit events (room management)
    JOIN_ROOM: "joinRoom",
    LEAVE_ROOM: "leaveRoom",
};

// Socket Rooms
export const SOCKET_ROOMS = {
    ALL_BETS: "allBets",
};