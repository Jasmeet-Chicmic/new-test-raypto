import React from "react";
import { useTranslation } from "react-i18next";
import { StyledModalSidebar } from "./styles";
import {
    CATEGORY_TYPES,
    SUBCATEGORY_TYPES,
    SUBCATEGORY_TRANSLATION_KEYS,
} from "../../../constants/searchFilters.constants";

import { ReactComponent as AK_ORIGINALS } from "../../../assets/images/AK Originals.svg?react";
import { ReactComponent as BONUS_BATTLES } from "../../../assets/images/Bonus_Battle.svg?react";
import { ReactComponent as CASINO_IMG } from "../../../assets/images/Frame (9).svg?react";
import { ReactComponent as GAME_SHOWS } from "../../../assets/images/Hat.svg?react";
import { ReactComponent as LIVE_CASINO } from "../../../assets/images/Live Casino.svg?react";
import { ReactComponent as WITH_SIDEBETS } from "../../../assets/images/WithSidebets.svg?react";

// Sidebar button configuration using constants
const SIDEBAR_BUTTONS = [
    {
        icon: CASINO_IMG,
        category: CATEGORY_TYPES.CASINO,
        subcategory: SUBCATEGORY_TYPES.ALL_GAMES,
        translationKey: SUBCATEGORY_TRANSLATION_KEYS[SUBCATEGORY_TYPES.ALL_GAMES],
    },
    {
        icon: AK_ORIGINALS,
        category: CATEGORY_TYPES.CASINO,
        subcategory: SUBCATEGORY_TYPES.AK_ORIGINALS,
        translationKey: SUBCATEGORY_TRANSLATION_KEYS[SUBCATEGORY_TYPES.AK_ORIGINALS],
    },
    {
        icon: CASINO_IMG,
        category: CATEGORY_TYPES.CASINO,
        subcategory: SUBCATEGORY_TYPES.SLOTS,
        translationKey: SUBCATEGORY_TRANSLATION_KEYS[SUBCATEGORY_TYPES.SLOTS],
    },
    {
        icon: GAME_SHOWS,
        category: CATEGORY_TYPES.CASINO,
        subcategory: SUBCATEGORY_TYPES.GAME_SHOWS,
        translationKey: SUBCATEGORY_TRANSLATION_KEYS[SUBCATEGORY_TYPES.GAME_SHOWS],
    },
    {
        icon: LIVE_CASINO,
        category: CATEGORY_TYPES.CASINO,
        subcategory: SUBCATEGORY_TYPES.LIVE_CASINO,
        translationKey: SUBCATEGORY_TRANSLATION_KEYS[SUBCATEGORY_TYPES.LIVE_CASINO],
    },
    {
        icon: WITH_SIDEBETS,
        category: CATEGORY_TYPES.CASINO,
        subcategory: SUBCATEGORY_TYPES.WITH_SIDEBETS,
        translationKey: SUBCATEGORY_TRANSLATION_KEYS[SUBCATEGORY_TYPES.WITH_SIDEBETS],
    },
    {
        icon: BONUS_BATTLES,
        category: CATEGORY_TYPES.CASINO,
        subcategory: SUBCATEGORY_TYPES.BONUS_BATTLES,
        translationKey: SUBCATEGORY_TRANSLATION_KEYS[SUBCATEGORY_TYPES.BONUS_BATTLES],
    },
];

const ModalSidebar = ({ selectedSubcategory, onSubcategoryChange }) => {
    const { t } = useTranslation();

    return (
        <StyledModalSidebar>
            {SIDEBAR_BUTTONS.map((button, index) => {
                const IconComponent = button.icon;
                const isActive = button.subcategory === selectedSubcategory;

                return (
                    <div
                        key={index}
                        className={`option ${isActive ? "active !text-[#7AC753]" : ""}`}
                        onClick={() => onSubcategoryChange(button.subcategory)}
                    >
                        {IconComponent && (
                            <div className={`icon ${isActive ? "active-icon" : ""}`}>
                                <IconComponent />
                            </div>
                        )}
                        {t(button.translationKey)}
                    </div>
                );
            })}
        </StyledModalSidebar>
    );
};

export default ModalSidebar;
