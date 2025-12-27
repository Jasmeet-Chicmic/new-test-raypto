import React from "react";
import { useTranslation } from "react-i18next";
import { OverviewTab, SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Tower (Dragon Tower) game - now a hook to support translations
export const useTowerFairnessContent = () => {
    const { t } = useTranslation();

    return [
        {
            label: t("games.fairness.tabs.overview"),
            content: <OverviewTab
                title={t("games.fairness.tower.title")}
                paragraphs={[
                    t("games.fairness.tower.paragraph1"),
                    t("games.fairness.tower.paragraph2")
                ]}
                features={[
                    t("games.fairness.tower.feature1"),
                    t("games.fairness.tower.feature2"),
                    t("games.fairness.tower.feature3"),
                    t("games.fairness.tower.feature4")
                ]}
            />,
        },
        {
            label: t("games.fairness.tabs.seeds"),
            content: <SeedsTab />,
        },
        {
            label: t("games.fairness.tabs.verify"),
            content: <VerifyTab defaultGame="Tower" />,
        },
    ];
};

// Keep legacy export for backward compatibility
export const towerFairnessContent = [
    {
        label: "Overview",
        content: <OverviewTab
            title="Dragon Tower Fairness"
            paragraphs={[
                "Dragon Tower is a climbing game where players navigate up a tower by selecting tiles. Each level contains safe tiles (dragon eggs) and dangerous tiles (skulls). Players can cash out at any point to secure their winnings.",
                "Every tile arrangement is provably fair, using cryptographic algorithms to ensure the game cannot be manipulated. You can verify any game result to confirm its fairness."
            ]}
            features={[
                "Choose your difficulty level (Easy, Normal, Hard)",
                "Select tiles to climb the tower",
                "Cash out anytime to secure winnings",
                "Provably fair tile generation"
            ]}
        />,
    },
    {
        label: "Seeds",
        content: <SeedsTab />,
    },
    {
        label: "Verify",
        content: <VerifyTab defaultGame="Tower" />,
    },
];
