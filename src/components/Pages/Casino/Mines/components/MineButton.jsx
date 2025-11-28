import React from "react";
import { MINE_OBJECT } from "../constants";
import { BombSvg, ExpolitionBombSvg, JewlSvg } from "../svgs";
import IMAGES from "../../../../../assets/images";

const buttonBaseClass =
  "w-full h-full rounded-lg aspect-square transition-all duration-200 flex items-center justify-center";

const MineButton = ({ point, mine, isAuto, onClick, revealType, isRevealing }) => {
  const handleClick = () => {

    onClick(point);
  };

  const renderMineContent = () => {
    if (!mine?.mined) return null;

    if (mine.mine === MINE_OBJECT.GEM) {
      return (
        <div className="animate-bounding minestar">
          <img src={IMAGES.MineStar} alt="" />
        </div>
      );
    }

    if (mine.mine === MINE_OBJECT.BOMB) {
      return (
        <div className="animate-bounding relative mine">
          <img src={IMAGES.MineBomb} alt="" />
        </div>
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

  const buttonStateClass = mine?.mine
    ? `bg-white/20 ${isAuto ? "border-[5px] border-[#9000ff]" : ""}`
    : isAuto
      ? "bg-[#9000ff]"
      : "bg-white/20";

  const revealClass =
    isRevealing && revealType === "bomb"
      ? "reveal-bomb"
      : isRevealing
        ? "reveal-gem"
        : "";

      console.log("reveal class",revealClass);
      
  return (
    <button
      type="button"
      className={`${buttonBaseClass} ${buttonStateClass} ${revealClass}`}
      onClick={handleClick}
    >
      {content}
    </button>
  );
};

export default MineButton;

