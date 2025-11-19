import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { optionsSport } from "../../SportsHeader/SportsHeader";
import FireIcon from "./FireIcon";
import { StyledHeaderDropdown } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../../../store/hooks";
import { setSportsSelectedOption } from "../../../../../store/slices/uiSlice";

const SportHeaderDropdown = ({ isOpen }) => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { isMobileScreen, sportsSelectedOption } = useAppSelector((state) => state.ui);

  useEffect(() => {
    const updateQueryParams = () => {
      const urlParams = new URLSearchParams(location.search);
      const param = urlParams.get("bt-path");
      if (param) {
        dispatch(setSportsSelectedOption(param)); // Update the global state
      }
    };

    // Call the function when the component mounts
    updateQueryParams();
  }, [dispatch, location.search]);

  return (
    <StyledHeaderDropdown isOpen={isOpen} id="nav2">
      <div className="bt6357 bt7960 bt6360">
        <div className="bt6359 bt7964">
          <div className="bt7961 bt7964">
            {optionsSport.map((item, index) => {
              const buttonIsActive = item.url === sportsSelectedOption;

              return (
                <Link
                  to={`/sports?bt-path=${encodeURIComponent(item.url)}`}
                  onClick={() => dispatch(setSportsSelectedOption(item.url))}
                  key={index}
                >
                  <div className="bt7963">
                    <a className="bt7962 bt6207 bt7965" href="/soccer-1">
                      <div
                        className="bt7968"
                        data-editor-id="expandedNavbarIcon"
                      >
                        {item?.isFire && <FireIcon />}
                        <div
                          className={`bt7967 ${buttonIsActive ? "active" : ""}`}
                        >
                          {item.icon}
                        </div>
                      </div>
                      <span
                        className={`bt7970 ${buttonIsActive ? "active" : ""}`}
                      >
                        {item.name}
                      </span>
                    </a>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </StyledHeaderDropdown>
  );
};

export default SportHeaderDropdown;
