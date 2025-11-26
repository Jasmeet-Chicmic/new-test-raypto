import React, { Fragment, useMemo, useState } from "react";
import { ReactComponent as BALANCE_IMG } from "../../../assets/images/AK BALANCE.svg?react";

import { SECTIONS } from "../../../assets/MockData/mockData";
import { ReactComponent as VISA_IMG } from "../../../assets/images/Frame (18).svg?react";
import { ReactComponent as DEBIT_IMG } from "../../../assets/images/Frame (19).svg?react";
import { ReactComponent as ARROW_ICON } from "../../../assets/images/Frame (2).svg?react";
import { ReactComponent as PAY_IMG } from "../../../assets/images/Frame (20).svg?react";
import { ReactComponent as GOOGLE_IMG } from "../../../assets/images/Frame (21).svg?react";
import Button from "../../Common/Buttons/Button";
import DropdownOptions from "./DropdownOptions";
import SideBarClosed from "./SideBarClosed";
import SidebarOption from "./SidebarOption";
import { StyledOpenedSidebar } from "./StyledSidebar";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setSelectedOption, setSidebarOpen } from "../../../store/slices/uiSlice";
import IMAGES from "../../../assets/images";
import { ROUTES } from "../../../constants/routes";
import { useLocation, useNavigate } from "react-router-dom";
import CasinoToggleButton from "./CasinoToggleButton";

const CASINO_DROPDOWN_ALLOWED_ROUTES = [
  ROUTES.CASINO,
  ROUTES.RAYPTO_ORIGINALS,
  ROUTES.BONUS_BATTLES,
  ROUTES.LIVE_CASINO,
  ROUTES.WITH_SIDEBETS,
];
const SideBar = () => {
  const navigate = useNavigate();
  const [sections, setSections] = useState(SECTIONS);
  const dispatch = useAppDispatch();
  const { isTabletScreen, selectedOption, isSidebarOpen } = useAppSelector((state) => state.ui);
  const location = useLocation();
  const isCasinoRoute = useMemo(
    () => CASINO_DROPDOWN_ALLOWED_ROUTES.includes(location.pathname),
    [location.pathname]
  );

  const handleDropdownClick = (sectionIndex, optionIndex, sidebarUrl) => {
    const updatedSections = [...sections];
    updatedSections[sectionIndex].options[optionIndex].isOpenedDropdown =
      !updatedSections[sectionIndex].options[optionIndex].isOpenedDropdown;

    // Check if a sub-option is selected, reset main option if needed
    const selectedSubOption =
      sections[sectionIndex].options[optionIndex].selectedSubOption;
    if (
      selectedSubOption !== null &&
      !updatedSections[sectionIndex].options[optionIndex].isOpenedDropdown
    ) {
      updatedSections[sectionIndex].selectedOption = sidebarUrl;
      dispatch(setSelectedOption(sidebarUrl));
    } else if (
      selectedSubOption !== null &&
      updatedSections[sectionIndex].options[optionIndex].isOpenedDropdown
    ) {
      updatedSections[sectionIndex].selectedOption = null;
    }

    setSections(updatedSections);
  };

  const handleSidebarOptionClick = (sectionIndex, optionIndex, sidebarUrl) => {
    const updatedSections = sections.map((section, idx) => ({
      ...section,
      options: section.options.map((option, optIdx) => ({
        ...option,
        selectedSubOption: null,
      })),
      selectedOption: idx === sectionIndex ? sidebarUrl : null,
    }));
    setSections(updatedSections);
    dispatch(setSelectedOption(sidebarUrl));
  };

  const handleDropdownOptionClick = (
    sectionIndex,
    mainOptionIndex,
    subOptionIndex,
    sidebarUrl
  ) => {
    const updatedSections = sections.map((section, idx) => ({
      ...section,
      selectedOption: null,
      options: section.options.map((option, optIdx) => ({
        ...option,
        selectedSubOption:
          idx === sectionIndex && optIdx === mainOptionIndex
            ? sidebarUrl
            : null,
      })),
    }));
    dispatch(setSelectedOption(sidebarUrl));
    setSections(updatedSections);
  };

  if (isTabletScreen && !isSidebarOpen) return null;

  return isSidebarOpen ? (
    <StyledOpenedSidebar className="sidebar-container">
      <div className="main-logo-container justify-between items-center flex">
          <button className="menu-btn mobile-menubtn" onClick={() => dispatch(setSidebarOpen(false))}>
            <img src={IMAGES.hamburgerIcon} alt="treasure" />
          </button>
          <div className="site-logo">
            <button className="logo" onClick={() => navigate("/")}>
                <img src={IMAGES.fullLogo} alt="treasure" />
              </button>
          </div>
        </div> 
      <div className="custom-scroll sidebar-scroll">
        <div className="sidebar-content">
          {/* <div className="menu-items p-4">
            <div className="casino-button">
              <button className="casino-btn w-full flex justify-between items-center gap-x-4 gap-y-2 text-[#7AC753]" onClick={() =>navigate(ROUTES.CASINO)}>
                Casino
                <img src={IMAGES.gamepadIcon} alt="Casino" />
              </button>
            </div>
          </div> */}

          <div>
            {/* <BALANCE_IMG width={"100%"} /> */}
          </div>

          {sections.map((section, sectionIndex) => (
            <div className="menu-items px-4" key={sectionIndex}>
              {sectionIndex === 0 ? (
                <div className="w-38 flex justify-between items-center cursor-pointer">
                  {/* <span className="other-text">{section.name}</span> */}
                  {/* <ARROW_ICON  /> */}
                </div>
              ) : (
                // <span className="other-text">{section.name}</span>
                <span className=""></span>
              )}

              <div className="other-section flex">
                {section.options.map((option, optionIndex) => {
                  const optionKey = `${sectionIndex}-${optionIndex}-${option.text}`;
                  const usesCasinoButton = Boolean(option.useCasinoToggleButton);
                  const isOpenCasino = usesCasinoButton && option.isOpenedDropdown && isCasinoRoute;
                  const shouldRenderDropdown =
                    option.isOpenedDropdown &&
                    option.dropdownOptions &&
                    (!usesCasinoButton || isCasinoRoute);

                  const handleOptionSelection = () =>
                    handleSidebarOptionClick(
                      sectionIndex,
                      optionIndex,
                      option.sidebarUrl
                    );

                  const handleToggle = () =>
                    handleDropdownClick(
                      sectionIndex,
                      optionIndex,
                      option.sidebarUrl
                    );

                  const handleCasinoButtonClick = () => {
                    handleOptionSelection();
                    if (!option.isOpenedDropdown) {
                      handleToggle();
                    }
                    if (location.pathname !== option.sidebarUrl) {
                      navigate(option.sidebarUrl);
                    }
                  };

                  return (
                    <Fragment key={optionKey}>
                      {usesCasinoButton ? (
                        <CasinoToggleButton
                          isOpen={isOpenCasino}
                          onClick={handleCasinoButtonClick}
                        />
                      ) : (
                        <SidebarOption
                          onClick={handleOptionSelection}
                          onClickDropdown={handleToggle}
                          {...option}
                          isActive={option.sidebarUrl === selectedOption}
                          sidebarUrl={option.sidebarUrl}
                          isBiggerOption={true}
                        />
                      )}

                      {shouldRenderDropdown && (
                        <div
                          id={
                            usesCasinoButton ? "casino-dropdown-options" : undefined
                          }
                        >
                          <DropdownOptions
                            options={option.dropdownOptions}
                            onSubOptionClick={(subOptionIndex, sidebarUrl) =>
                              handleDropdownOptionClick(
                                sectionIndex,
                                optionIndex,
                                subOptionIndex,
                                sidebarUrl
                              )
                            }
                            activeSubOptionIndex={selectedOption}
                          />
                        </div>
                      )}
                    </Fragment>
                  );
                })}
              </div>
            </div>
          ))}
          {/* <div className="divider" /> */}

          {/* <div className="payment">
            <Button className="buy-crypto">Buy Crypto</Button>

            <div className="payment-methods">
              <VISA_IMG />
              <DEBIT_IMG />
              <PAY_IMG />
              <GOOGLE_IMG />
            </div>
          </div> */}
        </div>
      </div>
    </StyledOpenedSidebar>
  ) : (
    <SideBarClosed toggleSideBar={(value) => dispatch(setSidebarOpen(value))} />
  );
};

export default SideBar;
