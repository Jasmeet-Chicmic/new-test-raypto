import React, {memo, useMemo, useCallback} from "react";
import {Link} from "react-router-dom";
import {useTranslation} from "react-i18next";
import {StyledNavHeaderBtn, StyledNavigationHeader} from "./styles";
import {useAppDispatch, useAppSelector} from "../../../store/hooks";
import {setSelectedOption} from "../../../store/slices/uiSlice";
import {
 BUTTONS_CASINO,
 BUTTONS_NFT,
} from "../../../constants/navigationButtons";
import PropTypes from "prop-types";
const NavigationHeader = ({isNftPage}) => {
 const {t} = useTranslation();
 const dispatch = useAppDispatch();
 const selectedOption = useAppSelector((state) => state.ui.selectedOption);
 const buttons = useMemo(
  () => (isNftPage ? BUTTONS_NFT : BUTTONS_CASINO),
  [isNftPage]
 );

 const handleSelect = useCallback(
  (target) => {
   if (target !== selectedOption) {
    dispatch(setSelectedOption(target));
   }
  },
  [dispatch, selectedOption]
 );

 return (
  <StyledNavigationHeader>
   <div className="content-wrapper">
    {buttons.map((button) => (
     <Link
      key={button.url}
      to={button.url}
      onClick={() => handleSelect(button.url)}
     >
      <StyledNavHeaderBtn
       className={`${button.url === selectedOption ? "active" : ""} ${
        button.icon ? "with-icon" : ""
       }`}
      >
       {button.icon && (
        <img
         loading="lazy"
         width={17}
         height={17}
         src={button.icon}
         alt={t(button.labelKey)}
        />
       )}
       {t(button.labelKey)}
      </StyledNavHeaderBtn>
     </Link>
    ))}
   </div>
  </StyledNavigationHeader>
 );
};

NavigationHeader.propTypes = {
 isNftPage: PropTypes.bool,
};
export default memo(NavigationHeader);
