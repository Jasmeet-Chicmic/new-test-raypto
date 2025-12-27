/**
 * Games Configuration - Single Source of Truth
 * 
 * This file contains the centralized configuration for all games.
 * Add, modify, or remove games here and the changes will reflect across all pages.
 * 
 * Each game config should have:
 * - gameType: Numeric ID matching backend GAME_TYPES
 * - name: Display name for the game
 * - route: Navigation path
 * - coverImage: Image asset key from IMAGES
 * - disabled: Default disabled state (can be overridden by backend)
 * - playingCount: Default playing count (can be dynamic in future)
 */

import IMAGES from "../assets/images";
import { ROUTES } from "./routes.constants";
import { GAME_TYPES } from "./constants";


const DUMMY_GAME_CONFIG = [
    {
        gameType: GAME_TYPES.WHEEL,
        name: "Wheel",
        route: ROUTES.WHEEL,
        coverImage: IMAGES.WheelCover,
        disabled: true,
        playingCount: 0,
    },
    {
        gameType: GAME_TYPES.FLIP,
        name: "Coin Flip",
        route: ROUTES.COIN_FLIP,
        coverImage: IMAGES.CoinFlipCover,
        disabled: true,
        playingCount: 0,
    },
]
/**
 * Master list of all games
 * Order here determines display order in UI
 */
export const GAMES_CONFIG = [
    {
        gameType: GAME_TYPES.MINES,
        name: "Mines",
        route: ROUTES.MINES,
        coverImage: IMAGES.MinesCover,
        disabled: false,
        playingCount: 100,
    },
    {
        gameType: GAME_TYPES.DICE,
        name: "Dice",
        route: ROUTES.DICE,
        coverImage: IMAGES.DiceCover,
        disabled: false,
        playingCount: 89,
    },
    {
        gameType: GAME_TYPES.KENO,
        name: "Keno",
        route: ROUTES.KENO,
        coverImage: IMAGES.KenoCover,
        disabled: false,
        playingCount: 10,
    },
    {
        gameType: GAME_TYPES.LIMBO,
        name: "Limbo",
        route: ROUTES.LIMBO,
        coverImage: IMAGES.LimboCover,
        disabled: false,
        playingCount: 15,
    },
    {
        gameType: GAME_TYPES.DRAGON_TOWER,
        name: "Dragon Tower",
        route: ROUTES.TOWER,
        coverImage: IMAGES.TowerCover,
        disabled: false,
        playingCount: 64,
    },
   
    ...DUMMY_GAME_CONFIG,
    ...DUMMY_GAME_CONFIG,
];

/**
 * Helper function to get a game config by type
 * @param {number} gameType - The game type ID
 * @returns {Object|undefined} The game config or undefined
 */
export const getGameConfigByType = (gameType) => {
    return GAMES_CONFIG.find((game) => game.gameType === gameType);
};

/**
 * Helper function to get enabled games only
 * @returns {Array} Array of enabled game configs
 */
export const getEnabledGames = () => {
    return GAMES_CONFIG.filter((game) => !game.disabled);
};

/**
 * Helper function to get game types as an array
 * @returns {Array} Array of game type IDs
 */
export const getGameTypes = () => {
    return GAMES_CONFIG.map((game) => game.gameType);
};

export default GAMES_CONFIG;
