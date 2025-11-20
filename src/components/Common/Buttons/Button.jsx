import { Button as MuiButton } from "@mui/material";
import PropTypes from "prop-types";
import React from "react";
import styled from "styled-components";

export const StyledButton = styled(MuiButton)`
  && {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    transition: all 0.1s ease 0s;
    appearance: none;
    border: none;
    cursor: pointer;
    user-select: none;
    height: 40px;
    width:40px;
    border-radius: 8px;
    padding: 0px 12px;
    color: #ffffff;
    font-weight: 800;
    font-size: 14px;
    font-style: normal;
    text-transform: uppercase;
    min-width: 40px;
    background: linear-gradient(270.86deg, rgba(32, 19, 82, 0.65) -34.88%, rgba(47, 82, 43, 0.65) 11.84%, rgba(32, 36, 31, 0.65) 116.59%, rgba(75, 15, 117, 0.65) 158.08%);
    border: 1px solid rgba(74, 175, 39, 0.5);
    border-radius: 60px;

    &:hover {
      background: rgba(203, 215, 255, 0.055);
    }
  }
`;

const Button = ({ children, ...props }) => {
  return <StyledButton {...props}>{children}</StyledButton>;
};

Button.propTypes = {
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default Button;
