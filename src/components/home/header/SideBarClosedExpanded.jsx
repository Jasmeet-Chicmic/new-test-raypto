import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SECTIONS } from "../../../assets/MockData/mockData";
import { useAppSelector, useAppDispatch } from "../../../store/hooks";
import { useNavigate, useLocation } from "react-router-dom";
import Divider from "../../Common/Divider/Divider";
import { ROUTES } from "../../../constants/routes";
import { setSelectedOption } from "../../../store/slices/uiSlice";
import { Tooltip } from "react-tooltip";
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

const SideBarClosedExpanded = ({ onOptionSelect }) => {
  const { t } = useTranslation();
  const selectedOption = useAppSelector((state) => state.ui.selectedOption);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const [sections, setSections] = useState(SECTIONS);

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
    setSections(updatedSections);
  };

  const handleSidebarOptionClick = (sectionIndex, optionIndex, sidebarUrl) => {
    const updatedSections = [...sections];
    updatedSections[sectionIndex].selectedOption = sidebarUrl;
    setSections(updatedSections);
    dispatch(setSelectedOption(sidebarUrl));
  };
  const renderIcon = (icon, isActive = false, size = 24) => {
    if (!icon) return null;

    const commonProps = {
      className: isActive ? "activated" : "",
      style: { width: `${size}px`, height: `${size}px` },
    };

    if (typeof icon === "string") {
      return <img loading="lazy" width={size} height={size} src={icon} alt="icon" {...commonProps} />;
    }

    const IconComponent = icon;
    return <IconComponent {...commonProps} />;
  };

  return (
    <div className="sidebar-content custom-scroll scrollbar-hide">
      {sections.map((section, sectionIndex) => (
        <React.Fragment key={sectionIndex}>
          <div className="section">
            {section.options.map((option, optionIndex) => {
              const isParentActive = option.sidebarUrl === selectedOption;
              const hasSubOptions = option?.dropdownOptions?.length;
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
                  currentSection.options[optionIndex].isOpenedDropdown = true;
                  stateChanged = true;

                  const selectedSubOption = option.selectedSubOption;
                  if (selectedSubOption !== null) {
                    currentSection.selectedOption = null;
                  }
                }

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
                <React.Fragment key={`${option.sidebarUrl}-${optionIndex}`}>
                  <div
                    className={`parent-option ${isParentActive ? "active" : ""}`}
                    onClick={() => {
                      if (usesCasinoButton) {
                        // For Casino option, reuse the same toggle + navigation logic
                        handleCasinoButtonClick();
                      } else if (hasSubOptions) {
                        handleToggle();
                      } else {
                        handleOptionSelection();
                        navigate(option.sidebarUrl);
                      }
                    }}
                    data-tooltip-id="sidebar-tooltip"
                    data-tooltip-content={t(getTranslationKey(option.text))}
                  >
                    {renderIcon(option.icon, isParentActive)}
                  </div>

                  {shouldRenderDropdown && hasSubOptions ? (
                    <div className="child-options">
                      {option.dropdownOptions.map((subOption, subIndex) => {
                        const isSubActive = subOption.sidebarUrl === selectedOption;
                        return (
                          <div
                            key={`${subOption.sidebarUrl}-${subIndex}`}
                            className={`child-option ${isSubActive ? "active" : ""}`}
                            onClick={() => {
                              handleOptionSelection();
                              navigate(subOption.sidebarUrl);
                            }}
                            data-tooltip-id="sidebar-tooltip"
                            data-tooltip-content={t(getTranslationKey(subOption.text))}
                          >
                            {renderIcon(subOption.icon, isSubActive, 22)}
                          </div>
                        );
                      })}
                      <Divider className="separator"></Divider>
                    </div>
                  ) : null}

                </React.Fragment>
              );
            })}

            {sectionIndex !== sections.length - 1 && sectionIndex !== 0 && <Divider></Divider>}
          </div>
        </React.Fragment>
      ))}
      <Tooltip id="sidebar-tooltip" place="right" />
    </div>
  );
};

export default SideBarClosedExpanded;

