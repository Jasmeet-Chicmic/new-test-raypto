import React, {useState} from "react";
import styled from "styled-components";
import {GameHeaderBar} from "../../Pages/Casino/Mines/components";
import GameInfoModal from "../GameInfoModal";
import GameStatusOverlay from "./GameStatusOverlay";
import {useGetGameConfigForUserQuery} from "../../../store/api/gamesApi";
import {useGetProfileQuery} from "../../../store/api/userApi";
import PropTypes from "prop-types";
const StyledGameLayout = styled.div`
 position: relative;

 &.fullscreen-mode {
  .mines-wrapper {
  }

  .game-outer {
   //   max-width: none !important;
  }

  .game-area {
   //   max-width: none !important;
  }
 }
`;

/**
 * GameLayout - Common layout wrapper for all casino games
 * Handles the standard layout (bet panel left, game right, header bar bottom)
 * and provides fullscreen functionality
 *
 * @param {React.ReactNode} betPanel - The bet panel component (left side)
 * @param {React.ReactNode} gameContent - The game area component (right side)
 * @param {React.ReactNode} headerContent - Optional content above the main layout (e.g., payout table)
 * @param {React.ReactNode} customLayout - If provided, renders custom layout instead of standard bet/game panels
 * @param {Array} fairnessContent - Fairness modal tabs content
 * @param {number} gameType - Game type from GAME_TYPES constant
 * @param {string} wrapperClassName - Optional additional class for wrapper
 * @param {string} betPanelClassName - Class for bet panel container (e.g., "dice-bet-box")
 * @param {string} gameAreaClassName - Class for game area container (e.g., "dice-gameplay")
 * @param {React.ReactNode} children - Optional children (modals, etc.)
 * @param {string} pageClassName - Optional class for page section
 */
const GameLayout = ({
 betPanel,
 gameContent,
 headerContent,
 customLayout,
 fairnessContent,
 gameType,
 wrapperClassName = "",
 betPanelClassName = "",
 gameAreaClassName = "",
 children,
 pageClassName = "",
}) => {
 const [isFullscreen, setIsFullscreen] = useState(false);
 const [isGameInfoOpen, setIsGameInfoOpen] = useState(false);

 // Fetch game config to check maintenance/enabled status
 const {data: gameConfigResponse, isLoading: isConfigLoading} =
  useGetGameConfigForUserQuery(
   {gameType},
   {skip: !gameType, refetchOnMountOrArgChange: true}
  );

 // Fetch user profile to check account pause status
 const {data: profileResponse} = useGetProfileQuery();
 const userProfile = profileResponse?.data;
 const isAccountPaused = userProfile?.isAccountPaused ?? false;
 const accountPausedUntil = userProfile?.accountPausedUntil;

 const gameConfig = gameConfigResponse?.data;
 const isMaintenance = gameConfig?.isMaintenance ?? false;
 const isEnabled = gameConfig?.isEnabled ?? true;

 // Show overlay if loading, in maintenance, disabled, or account is paused
 const showOverlay =
  isConfigLoading || isMaintenance || !isEnabled || isAccountPaused;

 const handleFullscreenClick = () => {
  setIsFullscreen(!isFullscreen);
 };

 const handleGameInfoClick = () => {
  setIsGameInfoOpen(true);
 };

 return (
  <StyledGameLayout
   className={isFullscreen ? "fullscreen-mode" : "normal-mode"}
  >
   <section
    className={`${pageClassName} mines-wrapper rounded-[6px] my-8 w-full relative`}
   >
    {/* Loading/Maintenance/Disabled Overlay */}
    {showOverlay && (
     <GameStatusOverlay
      isLoading={isConfigLoading}
      isMaintenance={isMaintenance}
      isDisabled={!isEnabled}
      isAccountPaused={isAccountPaused}
      accountPausedUntil={accountPausedUntil}
     />
    )}

    <div
     className={`w-full justify-center game-area md:mb-0 md:p-8 game-outer lg:max-w-none p-4 md:p-8 lg:p-8 ${wrapperClassName}`}
    >
     {/* Optional header content (e.g., payout table for Keno) */}
     {headerContent}

     {/* Use custom layout if provided, otherwise use standard layout */}
     {customLayout ? (
      customLayout
     ) : (
      <div className="flex gap-6 w-full flex-col-reverse lg:flex-row max-w-[400px] lg:max-w-none mx-auto justify-center game-area md:mb-0">
       {/* Bet Panel - Left Side */}
       <div
        className={`lg:max-w-[363px] w-full p-6 flex-shrink-0 game-settings ${betPanelClassName}`}
       >
        {betPanel}
       </div>

       {/* Game Content - Right Side */}
       <div
        className={`flex flex-col items-start w-full playgame-container relative overflow-hidden ${gameAreaClassName}`}
       >
        {gameContent}
       </div>
      </div>
     )}
    </div>

    {/* Game Header Bar */}
    <GameHeaderBar
     fairnessContent={fairnessContent}
     onFullscreenClick={handleFullscreenClick}
     onGameInfoClick={handleGameInfoClick}
     gameType={gameType}
    />

    {/* Game Info Modal */}
    <GameInfoModal
     isOpen={isGameInfoOpen}
     onClose={() => setIsGameInfoOpen(false)}
     gameType={gameType}
    />

    {/* Additional children (e.g., result modals) */}
    {children}
   </section>
  </StyledGameLayout>
 );
};

GameLayout.propTypes = {
 betPanel: PropTypes.node.isRequired,
 gameContent: PropTypes.node.isRequired,
 headerContent: PropTypes.node,
 customLayout: PropTypes.node,
 fairnessContent: PropTypes.array,
 gameType: PropTypes.number.isRequired,
 wrapperClassName: PropTypes.string,
 betPanelClassName: PropTypes.string,
 gameAreaClassName: PropTypes.string,
 children: PropTypes.node,
 pageClassName: PropTypes.string,
};
export default GameLayout;
