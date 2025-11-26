import React from "react";
import { Link } from "react-router-dom";
import { StyledNavHeaderBtn, StyledNavigationHeader } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setSelectedOption } from "../../../store/slices/uiSlice";
import { BUTTONS_CASINO, BUTTONS_NFT } from "../../../constants/navigationButtons";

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
