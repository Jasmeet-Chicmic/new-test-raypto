import React from "react";
import { Link } from "react-router-dom";
import { ACCOUNT_DROPDOWN_OPTIONS } from "../../../assets/MockData/mockData";
import { ReactComponent as OUT } from "../../../assets/modelImages/Frame (12).svg?react";
import { StyledAccountDropdown } from "./styles";
import { useAppDispatch } from "../../../store/hooks";
import { setLoggedIn, setOpenDropdown } from "../../../store/slices/uiSlice";

const AccountDropdown = ({ userName }) => {
  const dispatch = useAppDispatch();

  return (
    <StyledAccountDropdown>
      <p className="hello-text">Hello, {userName}</p>

      {ACCOUNT_DROPDOWN_OPTIONS.map((option, index) => (
        <Link
          className="dropdown-option link"
          to={option.route}
          key={index}
          onClick={() => dispatch(setOpenDropdown(""))}
        >
          <option.icon />
          <span>{option.label}</span>
        </Link>
      ))}

      <Link
        className="dropdown-option link"
        to={"/"}
        onClick={() => {
          dispatch(setLoggedIn(false));
          dispatch(setOpenDropdown(""));
        }}
      >
        <OUT />
        <span>Log Out</span>
      </Link>
    </StyledAccountDropdown>
  );
};

export default AccountDropdown;
