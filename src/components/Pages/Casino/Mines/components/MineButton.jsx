import React from "react";
import { MINE_OBJECT } from "../constants";
import { BombSvg, ExpolitionBombSvg, JewlSvg } from "../svgs";
import IMAGES from "../../../../../assets/images";
import { useAppSelector } from "../../../../../store/hooks";
import { selectGameSettings } from "../../../../../store/slices/gameSettingsSlice";

const buttonBaseClass =
  "w-full h-full rounded-lg aspect-square transition-all duration-200 flex items-center justify-center focus-visible:outline-none !shadow-none !outline-none border-[1px] border-transparent";

const MineButton = ({ point, mine, isAuto, onClick, revealType, isRevealing, gameType }) => {
  const gameSettings = useAppSelector((state) => selectGameSettings(state, gameType));
  const handleClick = () => {

    onClick(point);
  };
  const isRevealedBomb = (mine) => {
    if (!mine) return false;

    return (
      mine.mined === true &&
      mine.selected === true &&
      mine.mine === MINE_OBJECT.BOMB
    );
  };

  const renderMineContent = () => {
    if (!mine?.mined) return null;

    if (mine.mine === MINE_OBJECT.GEM) {
      return (
        <div className="animate-bounding minestar">
          <img loading="lazy" src={IMAGES.MineStar} alt="" />
        </div>
      );
    }

    if (mine.mine === MINE_OBJECT.BOMB) {
      return (
        <>
          <div className={`animate-bounding relative mine  ${isRevealedBomb(mine) ? "bombanimation" : ""} ${!gameSettings?.isAnimationsEnabled ? isRevealedBomb(mine) ? "remove-bomb-animation" : "" : ""}`}>
            {/* <img loading="lazy" src={IMAGES.ExpolitionBombSvg} alt="" />  */}
          </div>
        </>
      );
    }

    return null;
  };

  const renderHiddenMineContent = () => {
    if (mine?.mined) return null;

    if (mine?.mine === MINE_OBJECT.GEM) {
      return (
        <div className="animate-bounding opacity-40 p-2">
          <JewlSvg />
        </div>
      );
    }

    if (mine?.mine === MINE_OBJECT.BOMB) {
      return (
        <div className="animate-bounding opacity-40 p-2">
          <BombSvg />
        </div>
      );
    }

    return null;
  };

  const content =
    renderMineContent() ||
    renderHiddenMineContent() || (
      <div className="w-full relative" style={{ paddingBottom: "100%" }}>
        <div className="absolute inset-0" />
      </div>
    );

  const selectedBtnCss = "bg-[linear-gradient(270.86deg,rgba(32,19,82,0.65)_-34.88%,rgba(47,82,43,0.65)_11.84%,rgba(32,36,31,0.65)_116.59%,rgba(75,15,117,0.65)_158.08%)] border !border-[rgba(74,175,39,0.5)] rounded-[10px] focus-visible:outline-none"
  const revealedBombCss = "bg-[linear-gradient(360deg,#871B1B_0%,#2E211A_100%)]  border !border-[rgba(143,69,53,0.3)] border-[1.35917px] shadow-[0_5.43667px_27.1834px_rgba(0,0,0,0.25)]  rounded-[13.5917px]"
  const autoRevealedGemCss = "bg-[rgba(22,21,23,0.7)] border !border-[rgba(122,199,83,0.2)] rounded-[10px] grayscale-[30%] opacity-[50%] focus-visible:outline-none"
  const autoRevealedBombCss = "bg-[rgba(135,27,27,0.4)] border !border-[rgba(143,69,53,0.3)] rounded-[10px] grayscale-[30%] opacity-[50%] focus-visible:outline-none"
  const buttonStateClass = mine?.mine
    ? `bg-[rgba(22,21,23,0.5)] ${isAuto ? selectedBtnCss : ""}`
    : isAuto
      ? selectedBtnCss
      : "bg-[rgba(22,21,23,0.5)]";

  const revealClass = !gameSettings?.isAnimationsEnabled ? "remove-animation" :
    isRevealing && revealType === "bomb"
      ? "reveal-bomb"
      : isRevealing
        ? "reveal-gem"
        : "";


  const revealStyleClass = isRevealing
    ? revealType === "bomb"
      ? revealedBombCss
      : selectedBtnCss
    : "";

  const minedStyleClass = mine?.mined
    ? mine?.selected
      ? mine.mine === MINE_OBJECT.BOMB
        ? revealedBombCss
        : selectedBtnCss
      : mine.mine === MINE_OBJECT.BOMB
        ? autoRevealedBombCss
        : autoRevealedGemCss
    : "";



  return (
    <button
      type="button"
      className={`${buttonBaseClass} ${buttonStateClass} ${revealClass} ${revealStyleClass} ${minedStyleClass} `}
      onClick={handleClick}
    >
      {content}
    </button>
  );
};

export default MineButton;

