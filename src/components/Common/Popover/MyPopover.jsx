import { Popover } from "@headlessui/react";
import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import CryptoFuturesCoins from "../CryptoFuturesCoins/CryptoFuturesCoins";
import { StyledPopover } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setSelectedOption } from "../../../store/slices/uiSlice";
import IMAGES from "../../../assets/images";
import PropTypes from "prop-types";
const MyPopover = ({
  parentOption,
  icon,
  title,
  position,
  subOptions = [],
  onClick,
}) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const dispatch = useAppDispatch();
  const selectedOption = useAppSelector((state) => state.ui.selectedOption);

  const buttonRef = useRef(null);

  const calculateTopPosition = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      return rect.bottom - (subOptions.length ? 72 : 36); // Use bottom to position below the button
    }
    return 0;
  };

  return (
    <Popover
      className="relative"
      onMouseEnter={() => setIsPopoverOpen(true)}
      onMouseLeave={() => setIsPopoverOpen(false)}
    >
      <Popover.Button ref={buttonRef}>
        {parentOption ? (
          <Link to={parentOption.sidebarUrl} className="link" onClick={onClick}>
            {parentOption.icon && (
              typeof parentOption.icon === "string" ? (
                <img loading="lazy"
                  src={parentOption.icon}
                  alt={`${parentOption.text} icon`}
                  className={
                    parentOption.sidebarUrl === selectedOption ? "activated" : ""
                  }
                  style={{ width: "24px", height: "24px" }}
                />
              ) : (
                <parentOption.icon
                  className={
                    parentOption.sidebarUrl === selectedOption ? "activated" : ""
                  }
                />
              )
            )}
            {/* <img loading="lazy" src={IMAGES.hamburgerIcon} alt="treasure" /> */}
          </Link>
        ) : (
          <div className="link" onClick={onClick} role="button" tabIndex={0} onKeyUp={()=>{}}>
            {icon}
          </div>
        )}
      </Popover.Button>

      {isPopoverOpen && (
        <StyledPopover
          style={{
            height: "auto",
            top: `${calculateTopPosition()}px`,
            left: subOptions.length ? "50px" : "66px",
            zIndex: 1000,
            width: subOptions.length ? "100%" : "auto",
          }}
        >
          {subOptions.length ? (
            <div className="container-popover">
              <div style={{ paddingBottom: "8px" }}>
                <div className="title">{parentOption.text}</div>
                {parentOption.text === "Crypto Futures" ? (
                  <div style={{ padding: "0 8px 0" }}>
                    <CryptoFuturesCoins />
                  </div>
                ) : (
                  subOptions?.map((option, optionIndex) => (
                    <Link
                      to={option.sidebarUrl}
                      className="option"
                      onClick={() => dispatch(setSelectedOption(option.sidebarUrl))}
                    >
                      {option.icon && (
                        <div className="icon">
                          {typeof option.icon === "string" ? (
                            <img loading="lazy"
                              src={option.icon}
                              alt={`${option.text} icon`}
                              className={
                                option.sidebarUrl === selectedOption
                                  ? "activated"
                                  : ""
                              }
                              style={{ width: "20px", height: "20px" }}
                            />
                          ) : (
                            <option.icon
                              className={
                                option.sidebarUrl === selectedOption
                                  ? "activated"
                                  : ""
                              }
                              style={{ marginLeft: "-4px" }}
                            />
                          )}
                        </div>
                      )}
                      {option.text}
                    </Link>
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="simple-popover">
              {parentOption ? parentOption.text : title}
              <div
                className={`arrow ${position === "left" ? "arrow-left" : "arrow-right"
                  }`}
                style={{ top: "6.60001px" }}
              ></div>
            </div>
          )}
        </StyledPopover>
      )}
    </Popover>
  );
};

MyPopover.propTypes = {
 parentOption: PropTypes.object,
 icon: PropTypes.node,
 title: PropTypes.string,
 position: PropTypes.string,
 subOptions: PropTypes.array,
 onClick: PropTypes.func,
};
export default MyPopover;
