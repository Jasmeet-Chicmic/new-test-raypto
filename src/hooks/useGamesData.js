/**
 * useGamesData Hook
 *
 * A custom hook that provides games data by merging:
 * 1. Frontend configuration (GAMES_CONFIG)
 * 2. Backend API response (maintenance status, enabled status)
 *
 * This hook is the single access point for games data across all components.
 */

import { useMemo } from "react";
import { useGetGameConfigsListForUserQuery } from "../store/api/gamesApi";
import { GAMES_CONFIG } from "../constants/gamesConfig";

/**
 * @typedef {Object} GameData
 * @property {number} gameType - Game type ID
 * @property {string} name - Display name
 * @property {string} route - Navigation route
 * @property {string} coverImage - Cover image source
 * @property {boolean} disabled - Whether game is disabled
 * @property {boolean} isMaintenance - Whether game is under maintenance
 * @property {boolean} isEnabled - Whether game is enabled from backend
 * @property {number} playingCount - Number of players currently playing
 */

/**
 * Hook to get games data merged with backend config
 *
 * @param {Object} options - Options for filtering games
 * @param {number[]} [options.gameTypes] - Specific game types to include (optional)
 * @param {boolean} [options.enabledOnly=false] - Only return enabled games
 * @param {number} [options.limit] - Limit the number of games returned
 * @returns {Object} { games, isLoading, error, configsMap }
 */
const useGamesData = (options = {}) => {
    const { gameTypes, enabledOnly = false, limit } = options;

    // Fetch game configs from API (RTK Query handles caching)
    const {
        data: configsData,
        isLoading,
        error,
    } = useGetGameConfigsListForUserQuery(
        {
            limit: 50,
            sortKey: "createdAt",
            sortDirection: -1,
        },
        { refetchOnMountOrArgChange: true }
    );

    // Create a map for quick lookup of backend configs
    const configsMap = useMemo(() => {
        const map = {};
        if (configsData?.data?.data) {
            configsData.data.data.forEach((config) => {
                map[config.type] = config;
            });
        }
        return map;
    }, [configsData]);

    // Merge frontend config with backend data
    const games = useMemo(() => {
        let result = GAMES_CONFIG.map((game) => {
            const backendConfig = configsMap[game.gameType];
            const isMaintenance = backendConfig ? backendConfig.isMaintenance : false;
            const isEnabled = backendConfig ? backendConfig.isEnabled : true;
            const isDisabled = game.disabled || !isEnabled;

            return {
                ...game,
                isMaintenance,
                isEnabled,
                disabled: isDisabled,
                // Use backend name if available, otherwise use frontend name
                name: backendConfig?.name || game.name,
            };
        });

        // Filter by specific game types if provided
        if (gameTypes && gameTypes.length > 0) {
            result = result.filter((game) => gameTypes.includes(game.gameType));
        }

        // Filter enabled only if requested
        if (enabledOnly) {
            result = result.filter((game) => !game.disabled && !game.isMaintenance);
        }

        // Apply limit if provided
        if (limit && limit > 0) {
            result = result.slice(0, limit);
        }

        return result;
    }, [configsMap, gameTypes, enabledOnly, limit]);

    return {
        games,
        isLoading,
        error,
        configsMap,
    };
};

export default useGamesData;
