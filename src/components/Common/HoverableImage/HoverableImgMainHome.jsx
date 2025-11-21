import React from "react";
import { Link } from "react-router-dom";
import { StyledHoverableImgMainHome, StyledPlayingCount } from "./styles";

const HoverableImgMainHome = ({ src, alt, route = "", playingCount = Math.floor(Math.random() * 100) }) => {
  const content = (
    <>
      <StyledHoverableImgMainHome>
        <img src={src} alt={alt} className="image-card" />
      </StyledHoverableImgMainHome>
      <StyledPlayingCount>
        <span className="status-indicator"></span>
        <span className="count-number">{playingCount}</span>
        <span className="playing-text">playing</span>
      </StyledPlayingCount>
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
