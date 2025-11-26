import React from "react";
import styled from "styled-components";
import IMAGES from "../../../assets/images";

const CasinoButton = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 60px;
  padding: 14px 18px;
  border-radius: 14px;
  border: 1px solid ${({ $isOpen }) => ($isOpen ? "#8ffd5b" : "rgba(255, 255, 255, 0.12)")};
  color: #f8ffe5;
  background: ${({ $isOpen }) =>
      $isOpen
        ? "linear-gradient(135deg, rgba(102, 220, 124, 0.35), rgba(9, 31, 7, 0.9))"
        : "rgba(20, 35, 16, 0.65)"};
  box-shadow: ${({ $isOpen }) =>
      $isOpen
        ? "0 12px 30px rgba(60, 255, 125, 0.25), inset 0 0 30px rgba(61, 255, 96, 0.15)"
        : "0 10px 25px rgba(0, 0, 0, 0.35)"};
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.25s ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    opacity: ${({ $isOpen }) => ($isOpen ? 0.45 : 0.25)};
    background-image: url(${({ $backgroundImage }) => $backgroundImage});
    background-size: cover;
    background-position: center;
    transition: opacity 0.25s ease;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-1px);
    border-color: #b7ff8f;
  }

  &:focus-visible {
    outline: 2px solid #b7ff8f;
    outline-offset: 2px;
  }

  .casino-content {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    z-index: 1;
  }

  .casino-logo {
    width: 40px;
    height: 40px;
    flex: 0 0 40px;
    border-radius: 12px;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 28px;
      height: 28px;
      object-fit: contain;
    }
  }

  .casino-label {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;

    .eyebrow {
      font-size: 11px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.75);
    }

    .title {
      font-size: 18px;
      font-weight: 700;
    }

    .helper {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.75);
    }
  }

  .casino-state {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: ${({ $isOpen }) =>
        $isOpen ? "rgba(0, 0, 0, 0.6)" : "rgba(255, 255, 255, 0.08)"};
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s ease;

    img {
      width: 18px;
      height: 18px;
      object-fit: contain;
    }
  }
`;

const CasinoToggleButton = ({ isOpen, onClick, isRouteActive }) => {
  const logoSrc = isOpen ? IMAGES.fullLogo : IMAGES.smallLogo;
  const toggleIcon = isOpen ? IMAGES.DownArrow : IMAGES.UpArrow;

  return (
    <CasinoButton
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls="casino-dropdown-options"
      $isOpen={isOpen}
    >
      <div className="casino-content">
        <div className="casino-logo">
          <img src={logoSrc} alt="Casino state" />
        </div>
        <div className="casino-label">
          <span className="title">Casino</span>
        </div>
        {/* <div className="casino-state">
          <img src={toggleIcon} alt={isOpen ? "Collapse casino menu" : "Expand casino menu"} />
        </div> */}
      </div>
    </CasinoButton>
  );
};

export default CasinoToggleButton;

