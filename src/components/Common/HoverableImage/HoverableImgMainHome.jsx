import React from "react";
import { Link } from "react-router-dom";
import { StyledHoverableImgMainHome } from "./styles";

const HoverableImgMainHome = ({ src, alt, route = "" }) => {
  const imageElement = (
    <StyledHoverableImgMainHome>
      <img src={src} alt={alt} className="image-card" />
    </StyledHoverableImgMainHome>
  );

  if (route && route.trim() !== "") {
    return (
      <Link to={route} style={{ textDecoration: "none", display: "block" }}>
        {imageElement}
      </Link>
    );
  }

  return <div>{imageElement}</div>;
};

export default HoverableImgMainHome;
