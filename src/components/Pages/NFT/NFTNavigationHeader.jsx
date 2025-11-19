import React from "react";
import { Link } from "react-router-dom";
import {
  StyledNavHeaderBtn,
  StyledNavigationHeader,
} from "../../Common/NavigationHeader/styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setSelectedOption } from "../../../store/slices/uiSlice";

const NFTNavigationHeader = (props) => {
  const dispatch = useAppDispatch();
  const selectedOption = useAppSelector((state) => state.ui.selectedOption);
  const buttons = props.buttons;

  return (
    <StyledNavigationHeader>
      <div className="content-wrapper">
        {buttons.map((button, index) => (
          <Link to={button.url} onClick={() => dispatch(setSelectedOption(button.url))}>
            <StyledNavHeaderBtn
              className={button.url === selectedOption ? "active" : ""}
              style={{ textTransform: "uppercase" }}
            >
              {button.label}
            </StyledNavHeaderBtn>
          </Link>
        ))}
      </div>
    </StyledNavigationHeader>
  );
};

export default NFTNavigationHeader;
