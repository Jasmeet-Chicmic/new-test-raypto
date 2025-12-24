// SidebarOption.js
import React from "react";
import { Link } from "react-router-dom";
import { ReactComponent as ARROW_DOWN } from "../../../assets/images/Arrow-Down.svg?react";
import { ReactComponent as ARROW_UP } from "../../../assets/images/Arrow-Up.svg?react";
import { DropdownBtn } from "../../Common/Buttons/DropdownBtn";
import IMAGES from "../../../assets/images";

const SidebarOption = ({
  icon: Icon,
  text,
  number,
  count,
  hasDropdown = false,
  isOpenedDropdown = false,
  onClickDropdown,
  isActive,
  onClick,
  sidebarUrl,
  isBiggerOption = false,
  isDisabled = false,
}) => {
  const handleDropdownClick = (e) => {
    e.preventDefault(); // Prevent the default behavior of the Link
    e.stopPropagation(); // Stop event propagation to prevent triggering onClick
    onClickDropdown();
  };
  return (
    <Link
      to={isDisabled ? "#" : sidebarUrl}
      style={{ pointerEvents: isDisabled ? "none" : "auto" }}
    >
      <div
        className={`option-sidebar ${isOpenedDropdown ? "opened-dropdown" : ""} ${isActive && !hasDropdown ? "option-active" : ""
          } ${isDisabled ? "disabled" : ""}`}
        onClick={(e) => {
          if (isDisabled) {
            e.preventDefault();
            return;
          }
          onClick();
          onClickDropdown && onClickDropdown();
        }}
      >
        {Icon && !hasDropdown && (
          <div
            style={{ color: isBiggerOption ? "#97B588" : "" }}
            className={`icon-img ${isActive ? "activated" : ""}`}
          >
            {typeof Icon === "string" ? (
              <img
                loading="lazy"
                src={Icon}
                alt={`${text} icon`}
                className="h-5 w-5 object-contain"
              />
            ) : (
              <Icon />
            )}
          </div>
        )}
        <span
          style={{ color: isBiggerOption ? "#97B588" : "" }}
          className={`info-text ${isActive && !hasDropdown ? "activated" : ""}  ${hasDropdown ? "hasdropdown" : ""
            }`}
        >
          {text}
        </span>
        <div className="numbers-spacer">
          {number && (
            <span className={`info-number ${isActive ? "activated" : ""}`}>
              {number}
            </span>
          )}
          {count && (
            <span className={`count ${isActive ? "activated" : ""}`}>{count}</span>
          )}
        </div>

        {hasDropdown && (
          <div className="arrow-dropdown">
            <DropdownBtn onClick={handleDropdownClick}>
              {isOpenedDropdown ? (
                <>
                  <img loading="lazy" src={IMAGES.DownArrow} alt="arrow-up" />{" "}
                </>
              ) : (
                <>
                  <img loading="lazy" src={IMAGES.UpArrow} alt="arrow-up" />{" "}
                </>
              )}
            </DropdownBtn>
          </div>
        )}
      </div>
    </Link>
  );
};

export default SidebarOption;
