import React, { useMemo, useEffect } from "react";
import SectionHeader from "../SectionHeader/SectionHeader";

import { ReactComponent as CASINO } from "../../../assets/images/Frame (9).svg?react";
import useSlider from "../../../hooks/useSlider";
import HoverableImgMainHome from "../HoverableImage/HoverableImgMainHome";
import Slider from "../Slider/Slider";
import { StyledCasinoSection } from "./StyledCasinoSection";
import IMAGES_ALIAS from "../../../assets/images.js";
import { ROUTES } from "../../../constants/routes.constants";
import {
    NUMBER_OF_CASINO_GAMES_ENABLED,
    GAME_TYPES,
} from "../../../constants/constants.js";
import { useGetGameConfigsListForUserQuery } from "../../../store/api/gamesApi";
import { useAppDispatch } from "../../../store/hooks";
import { setGameConfigs } from "../../../store/slices/gameConfigsSlice";
import { CasinoSectionSkeleton } from "../GameCardSkeleton";

const casinoImages = [
    {
        src: IMAGES_ALIAS.MinesCover,
        route: ROUTES.MINES,
        gameType: GAME_TYPES.MINES,
        disabled: false,
        playingCount: 100,
    },
    {
        src: IMAGES_ALIAS.DiceCover,
        route: ROUTES.DICE,
        gameType: GAME_TYPES.DICE,
        disabled: false,
        playingCount: 89,
    },
    {
        src: IMAGES_ALIAS.KenoCover,
        route: ROUTES.KENO,
        gameType: GAME_TYPES.KENO,
        disabled: false,
        playingCount: 10,
    },
    {
        src: IMAGES_ALIAS.LimboCover,
        route: ROUTES.LIMBO,
        gameType: GAME_TYPES.LIMBO,
        playingCount: 15,
        disabled: false,
    },
    {
        src: IMAGES_ALIAS.TowerCover,
        route: ROUTES.TOWER,
        gameType: GAME_TYPES.DRAGON_TOWER,
        playingCount: 64,
        disabled: false,
    },
    {
        src: IMAGES_ALIAS.WheelCover,
        route: ROUTES.WHEEL,
        gameType: GAME_TYPES.WHEEL,
        disabled: true,
        playingCount: 0,
    },
    {
        src: IMAGES_ALIAS.CoinFlipCover,
        route: ROUTES.COIN_FLIP,
        gameType: GAME_TYPES.FLIP,
        disabled: true,
        playingCount: 0,
    },
];

const CasinoSection = ({
    title = "CASINO",
    icon: Icon = CASINO,
    buttonLabel,
    buttonLink,
    showRecommended = true,
    showArrows = true,
    casinoGames = [],
    route = "",
}) => {
    const dispatch = useAppDispatch();
    const { containerRef, scrollLeft, scrollRight } = useSlider();

    // Fetch game configs list
    const { data: configsData, isLoading: isConfigsLoading } =
        useGetGameConfigsListForUserQuery({
            limit: 50,
            sortKey: "createdAt",
            sortDirection: -1,
        });

    // Update global store with game configs
    useEffect(() => {
        if (configsData?.data?.data) {
            dispatch(setGameConfigs(configsData.data.data));
        }
    }, [configsData, dispatch]);

    // Create a map for quick lookup of game configs
    const configsMap = useMemo(() => {
        const map = {};
        if (configsData?.data?.data) {
            configsData.data.data.forEach((config) => {
                map[config.type] = config;
            });
        }
        return map;
    }, [configsData]);

    // Memoize the games list to prevent creating new array on every render
    const gamesList = useMemo(() => {
        const baseGames = casinoGames.length ? casinoGames : casinoImages;

        // Map maintenance and enablement status from API
        return baseGames.map((game) => {
            if (typeof game === "object" && game !== null && game.gameType) {
                const config = configsMap[game.gameType];
                return {
                    ...game,
                    isMaintenance: config ? config.isMaintenance : false,
                    isEnabled: config ? config.isEnabled : true,
                    disabled: game.disabled || (config ? !config.isEnabled : false),
                };
            }
            return game;
        });
    }, [casinoGames, configsMap]);

    // Memoize CardsComponent to prevent recreating on every render
    const CardsComponent = useMemo(() => {
        return gamesList.map((game, index) => {
            // Support both object format { src, route } and string format
            const gameSrc = typeof game === "object" && game !== null ? game.src : game;
            const gameRoute =
                typeof game === "object" && game !== null ? game.route : route;
            const disabled =
                typeof game === "object" && game !== null ? game.disabled : false;
            const isMaintenance =
                typeof game === "object" && game !== null ? game.isMaintenance : false;
            const playingCount =
                typeof game === "object" && game !== null ? game.playingCount : 0;

            return (
                <HoverableImgMainHome
                    key={`${gameRoute}-${index}`}
                    src={gameSrc}
                    alt={`casino-${index}`}
                    route={disabled || isMaintenance ? "" : gameRoute}
                    disabled={disabled}
                    isMaintenance={isMaintenance}
                    playingCount={playingCount}
                />
            );
        });
    }, [gamesList, route]);

    return (
        <StyledCasinoSection className="slider-section">
            <SectionHeader
                iconHeader={Icon}
                casinoText={title}
                sideButton={buttonLabel}
                sideButtonLink={buttonLink}
                hasRecommended={showRecommended}
                hasArrows={showArrows}
                scrollLeft={scrollLeft}
                scrollRight={scrollRight}
                iconRoute={route}
            />

            {isConfigsLoading ? (
                <CasinoSectionSkeleton />
            ) : (
                <Slider
                    className="game-slider-component"
                    CardsComponent={CardsComponent}
                    containerRef={containerRef}
                />
            )}
        </StyledCasinoSection>
    );
};

export default React.memo(CasinoSection);
