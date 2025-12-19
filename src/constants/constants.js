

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
        MESSAGE_UPDATED_SUCCESSFULLY: "Message updated successfully",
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
    GAME_STATUS: {
        // Loading
        LOADING_TITLE: "Loading Game",
        LOADING_MESSAGE: "Please wait while we prepare the game for you...",

        // Maintenance
        MAINTENANCE_TITLE: "Under Maintenance",
        MAINTENANCE_MESSAGE:
         "This game is currently under maintenance. Please check back later.",

        // Disabled/Unavailable
        UNAVAILABLE_TITLE: "Game Unavailable",
        UNAVAILABLE_MESSAGE:
         "This game is currently unavailable. Please try again later or choose another game.",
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

export const CURRENCY = {
    ETH: 1,
    BTC: 2,
    SOL: 3,
    DOGE: 4,
    TRX: 5,
    BNB: 6
};

// Currency info lookup by CURRENCY value - icons are imported where needed
export const CURRENCY_INFO = {
    [CURRENCY.BTC]: { label: "Bitcoin", code: "BTC", iconKey: "bitcoincurrency" },
    [CURRENCY.ETH]: { label: "Ethereum", code: "ETH", iconKey: "ethcurrency" },
    [CURRENCY.SOL]: { label: "Solana", code: "SOL", iconKey: "solcurrency" },
    [CURRENCY.DOGE]: { label: "Doge", code: "DOGE", iconKey: "dogecurrency" },
    [CURRENCY.TRX]: { label: "TRX", code: "TRX", iconKey: "trxcurrency" },
    [CURRENCY.BNB]: { label: "BNB", code: "BNB", iconKey: "bnbcurrency" },
};

// Helper to get all currencies as an array
export const CURRENCY_LIST = Object.entries(CURRENCY).map(([code, value]) => ({
    value,
    code,
    ...CURRENCY_INFO[value]
}));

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
    // Chat events
    CHAT_SEND_MESSAGE: "chatSendMessage",
    CHAT_MESSAGE_SENT: "chatMessageSent", // Listen event for new messages
    CHAT_EDIT_MESSAGE: "chatEditMessage",
    CHAT_DELETE_MESSAGE: "chatDeleteMessage",
};

// Socket Rooms
export const SOCKET_ROOMS = {
    ALL_BETS: "allBets",
};

/**
 * Currency configuration for Game Info Modal
 * Used to display max betting limits per currency
 */
export const CURRENCY_CONFIG = [
    { code: "BTC", color: "#f7931a", iconKey: "bitcoincurrency" },
    { code: "ETH", color: "#6374ff", iconKey: "ethcurrency" },
    { code: "SOL", color: "#00d3b4", iconKey: "solcurrency" },
    { code: "BNB", color: "#f3ba2f", iconKey: "bnbcurrency" },
    { code: "DOGE", color: "#c3a634", iconKey: "dogecurrency" },
    { code: "TRX", color: "#ff002d", iconKey: "trxcurrency" },
];

/**
 * Game Info Configuration
 * Contains rules and betting limits for each game
 * Keys are GAME_TYPES numeric values
 */
export const GAME_INFO = {
    [GAME_TYPES.MINES]: {
        rules: [
            "Reveal mines to increase payout multiplier.",
            "Cash out at any point to win at the last recorded multiplier.",
            "Once a bomb is revealed the game is ended and wager is lost.",
            "Increase of configured bombs will increase multipliers on reveal.",
        ],
        bettingLimits: {
            BTC: { maxBet: 100.00000000, maxProfit: 20.00000000 },
            ETH: { maxBet: 1000.00000000, maxProfit: 500.00000000 },
            SOL: { maxBet: 100000.00000000, maxProfit: 10000.00000000 },
            BNB: { maxBet: 20000000.00000000, maxProfit: 2000000.00000000 },
            DOGE: { maxBet: 100000.00000000, maxProfit: 20000.00000000 },
            TRX: { maxBet: 2000000.00000000, maxProfit: 500000.00000000 },
        },
    },
    [GAME_TYPES.DICE]: {
        rules: [
            "Set your target multiplier and predict if the roll will be higher or lower.",
            "The higher your target multiplier, the lower your win chance.",
            "Win amount equals bet amount multiplied by the payout multiplier.",
            "Results are provably fair and can be verified.",
        ],
        bettingLimits: {
            BTC: { maxBet: 100.00000000, maxProfit: 20.00000000 },
            ETH: { maxBet: 1000.00000000, maxProfit: 500.00000000 },
            SOL: { maxBet: 100000.00000000, maxProfit: 10000.00000000 },
            BNB: { maxBet: 20000000.00000000, maxProfit: 2000000.00000000 },
            DOGE: { maxBet: 100000.00000000, maxProfit: 20000.00000000 },
            TRX: { maxBet: 2000000.00000000, maxProfit: 500000.00000000 },
        },
    },
    [GAME_TYPES.KENO]: {
        rules: [
            "Select up to 10 numbers from the 40 available tiles.",
            "Choose your difficulty level to adjust potential payouts.",
            "10 numbers will be drawn randomly each game.",
            "Payouts increase based on how many of your picks are hit.",
        ],
        bettingLimits: {
            BTC: { maxBet: 100.00000000, maxProfit: 20.00000000 },
            ETH: { maxBet: 1000.00000000, maxProfit: 500.00000000 },
            SOL: { maxBet: 100000.00000000, maxProfit: 10000.00000000 },
            BNB: { maxBet: 20000000.00000000, maxProfit: 2000000.00000000 },
            DOGE: { maxBet: 100000.00000000, maxProfit: 20000.00000000 },
            TRX: { maxBet: 2000000.00000000, maxProfit: 500000.00000000 },
        },
    },
    [GAME_TYPES.LIMBO]: {
        rules: [
            "Set your target multiplier before each round.",
            "If the result is equal to or higher than your target, you win.",
            "Higher target multipliers have lower win chances but bigger payouts.",
            "Maximum potential win is 1,000,000x your Raypto.",
        ],
        bettingLimits: {
            BTC: { maxBet: 100.00000000, maxProfit: 20.00000000 },
            ETH: { maxBet: 1000.00000000, maxProfit: 500.00000000 },
            SOL: { maxBet: 100000.00000000, maxProfit: 10000.00000000 },
            BNB: { maxBet: 20000000.00000000, maxProfit: 2000000.00000000 },
            DOGE: { maxBet: 100000.00000000, maxProfit: 20000.00000000 },
            TRX: { maxBet: 2000000.00000000, maxProfit: 500000.00000000 },
        },
    },
    [GAME_TYPES.DRAGON_TOWER]: {
        rules: [
            "Work your way up the tower by selecting tiles with dragon eggs.",
            "Each correct selection increases your multiplier.",
            "Cash out anytime to secure your winnings.",
            "Selecting a tile without an egg ends the game and you lose your wager.",
        ],
        bettingLimits: {
            BTC: { maxBet: 100.00000000, maxProfit: 20.00000000 },
            ETH: { maxBet: 1000.00000000, maxProfit: 500.00000000 },
            SOL: { maxBet: 100000.00000000, maxProfit: 10000.00000000 },
            BNB: { maxBet: 20000000.00000000, maxProfit: 2000000.00000000 },
            DOGE: { maxBet: 100000.00000000, maxProfit: 20000.00000000 },
            TRX: { maxBet: 2000000.00000000, maxProfit: 500000.00000000 },
        },
    },
};