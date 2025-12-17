import React, { Fragment, useEffect, useMemo, useState } from "react";
import { ReactComponent as BALANCE_IMG } from "../../../assets/images/AK BALANCE.svg?react";
import { useTranslation } from "react-i18next";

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
import LanguageSwitcher from "../../Common/LanguageSwitcher/LanguageSwitcher";
import { getTranslationKey } from "../../../i18n/sidebarTranslations";

const CASINO_DROPDOWN_ALLOWED_ROUTES = [
  ROUTES.CASINO,
  ROUTES.RAYPTO_ORIGINALS,
  ROUTES.BONUS_BATTLES,
  ROUTES.LIVE_CASINO,
  ROUTES.WITH_SIDEBETS,
  ROUTES.CASINO8,
  ROUTES.CASINO9,
  ROUTES.CASINO10,
  ROUTES.CASINO11,
  ROUTES.CASINO12,
  ROUTES.CASINO13,
  ROUTES.CASINO14,
  ROUTES.CASINO15,
  ROUTES.SLOTS,
  ROUTES.GAME_SHOWS
];
const SideBar = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [sections, setSections] = useState(SECTIONS);
  const dispatch = useAppDispatch();
  const { isTabletScreen, selectedOption, isSidebarOpen } = useAppSelector((state) => state.ui);
  const location = useLocation();
  const isCasinoRoute = useMemo(
    () => CASINO_DROPDOWN_ALLOWED_ROUTES.includes(location.pathname),
    [location.pathname]
  );

  // Automatically open Casino & Game category dropdowns on casino routes
  useEffect(() => {
    if (isCasinoRoute) {
      setSections((prevSections) => {
        const updatedSections = [...prevSections];
        const casinoSectionIndex = 0;
        const casinoOptionIndex = 0;
        const gameCategoryOptionIndex = 1;
        let changed = false;

        if (
          updatedSections[casinoSectionIndex]?.options[casinoOptionIndex] &&
          !updatedSections[casinoSectionIndex].options[casinoOptionIndex].isOpenedDropdown
        ) {
          updatedSections[casinoSectionIndex].options[casinoOptionIndex].isOpenedDropdown = true;
          changed = true;
        }

        if (
          updatedSections[casinoSectionIndex]?.options[gameCategoryOptionIndex] &&
          !updatedSections[casinoSectionIndex].options[gameCategoryOptionIndex].isOpenedDropdown
        ) {
          updatedSections[casinoSectionIndex].options[gameCategoryOptionIndex].isOpenedDropdown = true;
          changed = true;
        }

        return changed ? updatedSections : prevSections;
      });
    }
  }, [isCasinoRoute]);

  // Close both Casino and Game category dropdowns when navigating away from casino routes
  useEffect(() => {
    if (!isCasinoRoute) {
      setSections((prevSections) => {
        const updatedSections = [...prevSections];
        const casinoSectionIndex = 0;
        const casinoOptionIndex = 0; // Casino is the first option
        const gameCategoryOptionIndex = 1; // Game category is the second option

        // Close Casino dropdown if it's open
        if (
          updatedSections[casinoSectionIndex]?.options[casinoOptionIndex]?.isOpenedDropdown
        ) {
          updatedSections[casinoSectionIndex].options[casinoOptionIndex].isOpenedDropdown = false;
        }

        // Close Game category dropdown if it's open
        if (
          updatedSections[casinoSectionIndex]?.options[gameCategoryOptionIndex]?.isOpenedDropdown
        ) {
          updatedSections[casinoSectionIndex].options[gameCategoryOptionIndex].isOpenedDropdown = false;
        }

        return updatedSections;
      });
    }
  }, [isCasinoRoute]);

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
          <img loading="lazy" src={IMAGES.hamburgerIcon} alt="treasure" />
        </button>
        <div className="site-logo">
          <button className="logo" onClick={() => navigate("/")}>
            <img loading="lazy" src={IMAGES.fullLogo} alt="treasure" />
          </button>
        </div>
      </div>
      <div className="custom-scroll sidebar-scroll">
        <div className="sidebar-content">
          {/* <div className="menu-items p-4">
            <div className="casino-button">
              <button className="casino-btn w-full flex justify-between items-center gap-x-4 gap-y-2 text-[#7AC753]" onClick={() =>navigate(ROUTES.CASINO)}>
                Casino
                <img loading="lazy" src={IMAGES.gamepadIcon} alt="Casino" />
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

                  // Hide "Game category" when Casino dropdown is closed (by Casino button or route change)
                  // But keep it visible when Game category dropdown is open (user clicked on it)
                  const isGameCategory = sectionIndex === 0 && optionIndex === 1;
                  const casinoOption = sectionIndex === 0 ? sections[sectionIndex]?.options[0] : null;
                  const gameCategoryOption = isGameCategory ? option : null;
                  const shouldHideGameCategory =
                    isGameCategory &&
                    !casinoOption?.isOpenedDropdown &&
                    !gameCategoryOption?.isOpenedDropdown;

                  if (shouldHideGameCategory) {
                    return null;
                  }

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

                    const updatedSections = [...sections];
                    const currentSection = updatedSections[sectionIndex];
                    if (!currentSection?.options?.[optionIndex]) {
                      return;
                    }

                    const wasOpen = currentSection.options[optionIndex].isOpenedDropdown;
                    let stateChanged = false;
                    if (!wasOpen) {
                      // Force open Casino dropdown
                      currentSection.options[optionIndex].isOpenedDropdown = true;
                      stateChanged = true;

                      // Reset selected option if a sub-option was active
                      const selectedSubOption = option.selectedSubOption;
                      if (selectedSubOption !== null) {
                        currentSection.selectedOption = null;
                      }
                    }

                    // Ensure "Game category" dropdown stays in sync (always open when Casino is open)
                    const gameCategoryOptionIndex = 1; // Game category is the second option (index 1)
                    if (sectionIndex === 0 && gameCategoryOptionIndex < currentSection.options.length) {
                      const gameCategoryOption = currentSection.options[gameCategoryOptionIndex];
                      if (gameCategoryOption && gameCategoryOption.hasDropdown) {
                        if (!gameCategoryOption.isOpenedDropdown) {
                          currentSection.options[gameCategoryOptionIndex].isOpenedDropdown = true;
                          stateChanged = true;
                        }
                      }
                    }

                    if (stateChanged) {
                      setSections(updatedSections);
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
                          text={t(getTranslationKey(option.text))}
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

      {/* Language Switcher */}
      <div className="mt-auto language-menu w-full p-4">
        <LanguageSwitcher className="w-full !m-0" />
      </div>
    </StyledOpenedSidebar>
  ) : (
    <SideBarClosed toggleSideBar={(value) => dispatch(setSidebarOpen(value))} />
  );
};

export default SideBar;
