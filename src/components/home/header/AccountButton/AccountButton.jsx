import React from "react";
import Button from "../../../Common/Buttons/Button";
import AccountDropdown from "../../../models/rewardModel/AccountDropdown";
import { StyleAccountButton } from "./StyledAccountButton";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setOpenDropdown } from "../../../../store/slices/uiSlice";
import IMAGES from "../../../../assets/images";

const AccountButton = ({ dropdownPlacement = "top" }) => {
  const dispatch = useAppDispatch();
  const { openDropdown } = useAppSelector((state) => state.ui);

  const handleBtnClick = () => {
    dispatch(setOpenDropdown(openDropdown === "account" ? "" : "account"));
  };

  // const effectivePlacement = isTabletScreen ? "bottom" : dropdownPlacement;

  return (
    <StyleAccountButton>
      {/* {isTabletScreen ? ( */}
      {/* <button className="button" onClick={handleBtnClick}>
          <USER />
        </button> */}
      {/* ) : ( */}
      <Button className="account-button" onClick={handleBtnClick}>
        <div className="profile-icon">
          <img loading="lazy" src={IMAGES.profileIcon} alt="Profile" width={16} height={16} />
        </div>
      </Button>
      {/* )} */}
      {openDropdown === "account" ? (
        <>
          <div
            className="account-dropdown-overlay"
            onClick={() => dispatch(setOpenDropdown(""))}
            style={{
              position: "fixed",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              top: "0",
              left: "0",
              right: "0",
              bottom: "0",
              cursor: "pointer",
              height: "100%",
            }}
          ></div>
          <AccountDropdown placement={dropdownPlacement} />
        </>
      ) : null}
    </StyleAccountButton>
  );
};

export default AccountButton;
