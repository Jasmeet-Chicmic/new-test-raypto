import React from "react";
import { Link } from "react-router-dom";
import { SECTIONS } from "../../../assets/MockData/mockData";
import { useAppSelector } from "../../../store/hooks";
import { useNavigate } from "react-router-dom";
import Divider from "../../Common/Divider/Divider";
const SideBarClosedExpanded = ({ onOptionSelect }) => {
  const selectedOption = useAppSelector((state) => state.ui.selectedOption);
  const navigate = useNavigate();
  const renderIcon = (icon, isActive = false, size = 24) => {
    if (!icon) return null;

    const commonProps = {
      className: isActive ? "activated" : "",
      style: { width: `${size}px`, height: `${size}px` },
    };

    if (typeof icon === "string") {
      return <img src={icon} alt="icon" {...commonProps} />;
    }

    const IconComponent = icon;
    return <IconComponent {...commonProps} />;
  };

  return (
    <div className="sidebar-content custom-scroll scrollbar-hide">
      {SECTIONS.map((section, sectionIndex) => (
        <>
        <div className="section" key={sectionIndex}>
          {section.options.map((option, optionIndex) => {
            const isParentActive = option.sidebarUrl === selectedOption;
            const hasSubOptions = option?.dropdownOptions?.length;
            const isLastOption = optionIndex === section.options.length - 1;

            return (
              <React.Fragment key={`${option.sidebarUrl}-${optionIndex}`}>
                <div
                  // to={option.sidebarUrl}
                  className={`parent-option ${isParentActive ? "active" : ""}`}
                  onClick={() => {
                    console.log("Clicked option:<><><><>", option.sidebarUrl);
                    // onOptionSelect(option.sidebarUrl)}
                 navigate(option.sidebarUrl)}
                  }
                >
                  {renderIcon(option.icon, isParentActive)}
                </div>

                {hasSubOptions ? (
                  <div className="child-options">
                    {option.dropdownOptions.map((subOption, subIndex) => {
                      const isSubActive = subOption.sidebarUrl === selectedOption;
                      return (
                        <div
                          key={`${subOption.sidebarUrl}-${subIndex}`}
                          // to={subOption.sidebarUrl}
                          className={`child-option ${isSubActive ? "active" : ""}`}
                          onClick={() => {
                             console.log("Clicked SubOption:<><><><>", subOption.sidebarUrl);
                            // onOptionSelect(subOption.sidebarUrl)}
                          navigate(subOption.sidebarUrl)}
                          }
                        >
                          {renderIcon(subOption.icon, isSubActive, 22)}
                        </div>
                      );
                    })}
                    <Divider  className="separator" ></Divider>
                  </div>
                ) : null}
                 
              </React.Fragment>
            );
          })}
          {console.log("sectionIndex",sectionIndex)}
          
        {sectionIndex!==SECTIONS.length-1 && sectionIndex!==0 && <Divider></Divider>}
        </div>
        </>
      ))}
    </div>
  );
};

export default SideBarClosedExpanded;

