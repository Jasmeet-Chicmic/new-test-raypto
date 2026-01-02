import React, { Fragment, useState, useEffect, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";

import { SECTIONS } from "../../../assets/MockData/mockData";
import DropdownOptions from "./DropdownOptions";
import SideBarClosed from "./SideBarClosed";
import SidebarOption from "./SidebarOption";
import { StyledOpenedSidebar } from "./StyledSidebar";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setSelectedOption, setSidebarOpen } from "../../../store/slices/uiSlice";
import IMAGES from "../../../assets/images";
import { useNavigate } from "react-router-dom";
import CasinoToggleButton from "./CasinoToggleButton";
import LanguageSwitcher from "../../Common/LanguageSwitcher/LanguageSwitcher";
import { getTranslationKey } from "../../../i18n/sidebarTranslations";
import { useCasinoSections } from "../../../hooks/useCasinoSections";
import { ROUTE_CONSTANTS } from "../../../constants/routes.constants";
import { useClickOutside } from "../../../hooks/useClickOutside";

/**
 * Helper to update all options in a group to a given expanded state.
 * Uses the `expandGroup` property to find matching options.
 */
const updateExpandGroup = (sections, groupName, isExpanded) => {
  return sections.map((section) => ({
    ...section,
    options: section.options.map((option) => ({
      ...option,
      isOpenedDropdown:
        option.expandGroup === groupName ? isExpanded : option.isOpenedDropdown,
    })),
  }));
};

const SideBar = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { isTabletScreen, selectedOption, isSidebarOpen } = useAppSelector(
    (state) => state.ui
  );

  // Ref for click outside detection
  const sidebarRef = useRef(null);

  // Casino expansion state from hook
  const { isCasinoExpanded, isCasinoRoute, expandCasino } = useCasinoSections();

  // Local sections state
  const [sections, setSections] = useState(SECTIONS);

  // Check if sidebar should close (mobile/tablet or overlay breakpoint)
  const shouldCloseSidebarOnNavigate = useCallback(() => {
    const width = window.innerWidth;
    // Close on tablet/mobile OR on the 1025-1440px breakpoint where overlay is shown
    return isTabletScreen || (width >= 1025 && width <= 1440);
  }, [isTabletScreen]);

  // Handle click outside sidebar - close on mobile/tablet or overlay breakpoint
  const handleClickOutside = useCallback(() => {
    if (isSidebarOpen && shouldCloseSidebarOnNavigate()) {
      dispatch(setSidebarOpen(false));
    }
  }, [isSidebarOpen, shouldCloseSidebarOnNavigate, dispatch]);

  useClickOutside(sidebarRef, handleClickOutside);

  // Sync all options in "casino" group with expansion state
  useEffect(() => {
    setSections((prev) => updateExpandGroup(prev, "casino", isCasinoExpanded));
  }, [isCasinoExpanded]);

  const handleDropdownClick = (sectionIndex, optionIndex) => {
    setSections((prev) => {
      const updated = [...prev];
      const option = updated[sectionIndex].options[optionIndex];
      option.isOpenedDropdown = !option.isOpenedDropdown;
      return updated;
    });
  };

  const handleOptionClick = (sidebarUrl) => {
    dispatch(setSelectedOption(sidebarUrl));
    navigate(sidebarUrl);
    // Close sidebar on mobile/tablet or overlay breakpoint when option is clicked
    if (shouldCloseSidebarOnNavigate()) {
      dispatch(setSidebarOpen(false));
    }
  };

  const handleCasinoClick = () => {
    expandCasino();
    // Find casino option by its property, not by index
    const casinoOption = sections
      .flatMap((s) => s.options)
      .find((opt) => opt.useCasinoToggleButton);

    if (casinoOption?.sidebarUrl) {
      dispatch(setSelectedOption(casinoOption.sidebarUrl));
      navigate(casinoOption.sidebarUrl);
      // Close sidebar on mobile/tablet or overlay breakpoint when casino is clicked
      if (shouldCloseSidebarOnNavigate()) {
        dispatch(setSidebarOpen(false));
      }
    }
  };

  if (isTabletScreen && !isSidebarOpen) return null;

  return isSidebarOpen ? (
    <StyledOpenedSidebar ref={sidebarRef} className="sidebar-container">
      <div className="main-logo-container justify-between items-center flex">
        <button
          className="menu-btn mobile-menubtn"
          onClick={() => dispatch(setSidebarOpen(false))}
        >
          <img loading="lazy" src={IMAGES.hamburgerIcon} alt="menu" />
        </button>
        <div className="site-logo">
          <button className="logo" onClick={() => navigate(ROUTE_CONSTANTS.HOME)}>
            <img loading="lazy" src={IMAGES.fullLogo} alt="logo" />
          </button>
        </div>
      </div>

      <div className="custom-scroll sidebar-scroll">
        <div className="sidebar-content">
          {sections.map((section, sectionIndex) => (
            <div className="menu-items px-4" key={sectionIndex}>
              <div className="other-section flex">
                {section.options.map((option, optionIndex) => {
                  const usesCasinoButton = Boolean(option.useCasinoToggleButton);
                  const belongsToCasinoGroup = option.expandGroup === "casino";

                  // Hide options in casino group (except the toggle) when collapsed
                  if (belongsToCasinoGroup && !usesCasinoButton && !isCasinoExpanded) {
                    return null;
                  }

                  const showDropdown =
                    option.isOpenedDropdown &&
                    option.dropdownOptions &&
                    (!usesCasinoButton || isCasinoRoute);

                  return (
                    <Fragment key={`${sectionIndex}-${optionIndex}`}>
                      {usesCasinoButton ? (
                        <CasinoToggleButton
                          isOpen={isCasinoExpanded && isCasinoRoute}
                          onClick={handleCasinoClick}
                        />
                      ) : (
                        <SidebarOption
                          onClick={() => handleOptionClick(option.sidebarUrl)}
                          onClickDropdown={() =>
                            handleDropdownClick(sectionIndex, optionIndex)
                          }
                          {...option}
                          text={t(getTranslationKey(option.text))}
                          isActive={selectedOption?.startsWith(option.sidebarUrl)}
                        />
                      )}

                      {showDropdown && (
                        <div id={usesCasinoButton ? "casino-dropdown-options" : undefined}>
                          <DropdownOptions
                            options={option.dropdownOptions}
                            onSubOptionClick={(_, sidebarUrl) =>
                              handleOptionClick(sidebarUrl)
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
        </div>
      </div>

      <div className="mt-auto language-menu w-full p-4">
        <LanguageSwitcher className="w-full !m-0" />
      </div>
    </StyledOpenedSidebar>
  ) : (
    <SideBarClosed toggleSideBar={(value) => dispatch(setSidebarOpen(value))} />
  );
};

export default SideBar;
