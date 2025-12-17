import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { StyledHoverableImgMainHome, StyledPlayingCount } from "./styles";

const HoverableImgMainHome = ({ src, alt, route = "", playingCount = 0, disabled = false }) => {
  const { t } = useTranslation();

  const content = (
    <>
      <div className="game-slider">
        <StyledHoverableImgMainHome>
          <div className={`game ${disabled ? "grey-out" : ""}`}>
            <img loading="lazy" src={src} alt={alt} height={186} width={140} className="image-card" />
          </div>
        </StyledHoverableImgMainHome>
        <StyledPlayingCount>
          <span className="status-indicator"></span>
          <span className="count-number">{playingCount}</span>
          <span className="playing-text">{t("home.playing")}</span>
        </StyledPlayingCount>
      </div>
    </>
  );

  if (route && route.trim() !== "") {
    return (
      <Link to={route} style={{ textDecoration: "none", display: "block" }}>
        {content}
      </Link>
    );
  }

  return <div>{content}</div>;
};

export default HoverableImgMainHome;

