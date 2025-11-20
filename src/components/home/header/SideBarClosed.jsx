import React from "react";
import { SECTIONS } from "../../../assets/MockData/mockData";
import { ReactComponent as COLLAPSE_IMG } from "../../../assets/images/Frame (34).svg?react";
import MyPopover from "../../Common/Popover/MyPopover";
import { StyledClosedSidebar } from "./StyledSidebar";
import { useAppDispatch } from "../../../store/hooks";
import { setSelectedOption } from "../../../store/slices/uiSlice";
import IMAGES from "../../../assets/images";

const SideBarClosed = ({ toggleSideBar }) => {
  const dispatch = useAppDispatch();

  return (
    <StyledClosedSidebar className="sidebar-closed">
      {/* <MyPopover
        icon={<COLLAPSE_IMG style={{ width: "25px", height: "25px" }} />}
      position="left"
        title="Collapse"
        onClick={() => toggleSideBar(true)}
      /> */}

      <button className="menu-btn mobile-menubtn" onClick={() => toggleSideBar(true)}>
        <img src={IMAGES.hamburgerIcon} alt="treasure" />
      </button>

      {SECTIONS.map((section) =>
        section.options.map((option, optionIndex) => (
          <MyPopover
            key={`${option.sidebarUrl}-${optionIndex}`}
            parentOption={option}
            subOptions={option?.dropdownOptions}
            position="left"
            onClick={() => dispatch(setSelectedOption(option.sidebarUrl))}
          />
        ))
      )}
    </StyledClosedSidebar>
  );
};

export default SideBarClosed;
