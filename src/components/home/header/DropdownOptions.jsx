import React from "react";
import { useTranslation } from "react-i18next";
import CryptoFuturesCoins from "../../Common/CryptoFuturesCoins/CryptoFuturesCoins";
import SidebarOption from "./SidebarOption";
import Divider from "../../Common/Divider/Divider";
import { getTranslationKey } from "../../../i18n/sidebarTranslations";

const DropdownOptions = ({
  options,
  onSubOptionClick,
  activeSubOptionIndex,
}) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="dropdown-options">
        {options.map((option, optionIndex) =>
          option.text === "Crypto Futures" ? (
            <CryptoFuturesCoins key={optionIndex} />
          ) : (
            <div key={optionIndex}>
              <SidebarOption
                {...option}
                text={t(getTranslationKey(option.text))}
                onClick={() => onSubOptionClick(optionIndex, option.sidebarUrl)}
                isActive={option.sidebarUrl === activeSubOptionIndex}
              />
            </div>
          )
        )}
      </div>
      <Divider className="separator" />
    </>
  );
};

export default DropdownOptions;

