import React from "react";
import { Link } from "react-router-dom";
import { ReactComponent as AK_ORIGINALS } from "../../../assets/images/AK Originals.svg?react";
import { ReactComponent as BONUS_BATTLES } from "../../../assets/images/Bonus_Battle.svg?react";
import { ReactComponent as CASINO_IMG } from "../../../assets/images/Frame (9).svg?react";
import { ReactComponent as GAME_SHOWS } from "../../../assets/images/Hat.svg?react";
import { ReactComponent as LIVE_CASINO } from "../../../assets/images/Live Casino.svg?react";
import { ReactComponent as WITH_SIDEBETS } from "../../../assets/images/WithSidebets.svg?react";
import { StyledNavHeaderBtn, StyledNavigationHeader } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setSelectedOption } from "../../../store/slices/uiSlice";

const BUTTONS_CASINO = [
  { icon: <CASINO_IMG />, label: "Lobby", url: "/casino" },
  { icon: <AK_ORIGINALS />, label: "Raypto", url: "/raypto-originals" },
  { icon: <CASINO_IMG />, label: "Slots", url: "/slots" },
  { icon: <GAME_SHOWS />, label: "Shows", url: "/game-shows" },
  { icon: <LIVE_CASINO />, label: "Live", url: "/live-casino" },
  { icon: <WITH_SIDEBETS />, label: "Sidebets", url: "/with-sidebets" },
  { icon: <BONUS_BATTLES />, label: "Battles", url: "/bonus-battles" },
];

const BUTTONS_NFT = [
  { label: "Lobby", url: "/casino" },
  { label: "Raypto", url: "/raypto-originals" },
  { label: "Slots", url: "/slots" },
  { label: "Shows", url: "/game-shows" },
  { label: "Live", url: "/live-casino" },
  { label: "Sidebets", url: "/with-sidebets" },
  { label: "Battles", url: "/bonus-battles" },
];

const NavigationHeader = ({ isNftPage }) => {
  const dispatch = useAppDispatch();
  const selectedOption = useAppSelector((state) => state.ui.selectedOption);
  const buttons = isNftPage ? BUTTONS_NFT : BUTTONS_CASINO;

  return (
    <StyledNavigationHeader>
      <div className="content-wrapper">
        {buttons.map((button, index) => (
          <Link to={button.url} onClick={() => dispatch(setSelectedOption(button.url))}>
            <StyledNavHeaderBtn
              className={button.url === selectedOption ? "active" : ""}
            >
              {/* {button.icon && (
                <div
                  className={`btn-icon ${
                    button.url === selectedOption ? "active-icon" : ""
                  }`}
                >
                  {button.icon}
                </div>
              )} */}
              {button.label}
            </StyledNavHeaderBtn>
          </Link>
        ))}
      </div>
    </StyledNavigationHeader>
  );
};

export default NavigationHeader;
