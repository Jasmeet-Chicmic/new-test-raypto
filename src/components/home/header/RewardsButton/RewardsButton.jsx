import React, { useEffect, useRef, useState } from "react";
import { ReactComponent as ARROW_DOWN } from "../../../../assets/images/Frame (33).svg?react";
import TREASURE from "../../../../assets/images/IMAGE (44).webp";
import Model1 from "../../../models/rewardModel/Model1";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { setOpenDropdown } from "../../../../store/slices/uiSlice";

const RewardsButton = () => {
  const dispatch = useAppDispatch();
  const { openDropdown, isTabletScreen } = useAppSelector((state) => state.ui);

  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const dropdownRef = useRef(null);

  const handleBtnClick = () => {
    dispatch(setOpenDropdown(openDropdown === "rewards" ? "" : "rewards"));
  };

  const handleCloseDropdown = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      dispatch(setOpenDropdown(""));
    }
  };

  const handleBtnClickWithPropagation = (event) => {
    // Prevent the click event from reaching the window click event
    event.stopPropagation();
    handleBtnClick();
  };

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 440);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    window.addEventListener("click", handleCloseDropdown);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("click", handleCloseDropdown);
    };
  }, []);

  return (
    <div style={{ position: "relative" }}>
      <div
        onClick={handleBtnClickWithPropagation}
        style={{
          display: "inline-flex",
          padding: "7px 12px",
          alignItems: "center",
          gap: "10px",
          borderRadius: "8px",
          background: "rgba(203, 215, 255, 0.03)",
          cursor: "pointer",
        }}
      >
        <img loading="lazy"
          src={TREASURE}
          alt="treasure"
          style={{ width: "26px", height: "26px" }}
        />
        <p
          style={{
            width: "58px",
            color: "#fff",
            fontSize: "12px",
            fontStyle: "normal",
            fontWeight: "400",
            lineHeight: "14.4px",
            textTransform: "uppercase",
          }}
        >
          Rewards
        </p>
        <ARROW_DOWN style={{ width: "8px", height: "6px", color: "#b1b6c6" }} />
      </div>
      {openDropdown === "rewards" ? (
        <div
          ref={dropdownRef}
          className="rewards-container"
          style={{
            right: isTabletScreen ? "10px" : null,
            left: isTabletScreen ? (isSmallScreen ? "0px" : null) : "15px",
          }}
        >
          <div className="container-items">
            <div style={{ padding: "16px" }}>
              <Model1 />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default RewardsButton;
