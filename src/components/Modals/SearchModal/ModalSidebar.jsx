import React from "react";
import {useTranslation} from "react-i18next";
import {StyledModalSidebar} from "./styles";

import {ReactComponent as AK_ORIGINALS} from "../../../assets/images/AK Originals.svg?react";
import {ReactComponent as BONUS_BATTLES} from "../../../assets/images/Bonus_Battle.svg?react";
import {ReactComponent as CASINO_IMG} from "../../../assets/images/Frame (9).svg?react";
import {ReactComponent as GAME_SHOWS} from "../../../assets/images/Hat.svg?react";
import {ReactComponent as LIVE_CASINO} from "../../../assets/images/Live Casino.svg?react";
import {ReactComponent as WITH_SIDEBETS} from "../../../assets/images/WithSidebets.svg?react";

const ModalSidebar = ({selectedCategory, onCategoryChange}) => {
 const {t} = useTranslation();

 const BUTTONS_CASINO = [
  {icon: <BONUS_BATTLES />, category: "Casino", label: t("navigation.casino")},
  {icon: <CASINO_IMG />, category: "Casino", label: t("navigation.allGames")},
  {icon: <AK_ORIGINALS />, category: "Casino", label: t("navigation.raypto")},
  {icon: <CASINO_IMG />, category: "Casino", label: t("navigation.slots")},
  {icon: <GAME_SHOWS />, category: "Casino", label: t("navigation.shows")},
  {icon: <LIVE_CASINO />, category: "Casino", label: t("navigation.live")},
  {
   icon: <WITH_SIDEBETS />,
   category: "Casino",
   label: t("navigation.sidebets"),
  },
  {icon: <BONUS_BATTLES />, category: "Casino", label: t("navigation.battles")},
 ];

 return (
  <StyledModalSidebar>
   {BUTTONS_CASINO.map((button, index) => (
    <div
     key={index}
     className={`option ${
      button.label === selectedCategory ? "active !text-[#7AC753]" : ""
     }`}
     onClick={() => {
      onCategoryChange(button.label);
     }}
    >
     {button.icon && (
      <div
       className={`icon ${
        button.label === selectedCategory ? "active-icon" : ""
       }`}
      >
       {button.icon}
      </div>
     )}
     {button.label}
    </div>
   ))}
  </StyledModalSidebar>
 );
};

export default ModalSidebar;
