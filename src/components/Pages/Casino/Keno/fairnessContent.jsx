import React from "react";
import { useTranslation } from "react-i18next";
import { OverviewTab, SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Keno game - now a hook to support translations
export const useKenoFairnessContent = () => {
    const { t } = useTranslation();

    return [
        {
            label: t("games.fairness.tabs.overview"),
            content: <OverviewTab
                title={t("games.fairness.keno.title")}
                paragraphs={[
                    t("games.fairness.keno.paragraph1"),
                    t("games.fairness.keno.paragraph2")
                ]}
                features={[
                    t("games.fairness.keno.feature1"),
                    t("games.fairness.keno.feature2"),
                    t("games.fairness.keno.feature3"),
                    t("games.fairness.keno.feature4")
                ]}
            />,
        },
        {
            label: t("games.fairness.tabs.seeds"),
            content: <SeedsTab />,
        },
        {
            label: t("games.fairness.tabs.verify"),
            content: <VerifyTab defaultGame="Keno" />,
        },
    ];
};

// Keep legacy export for backward compatibility
export const kenoFairnessContent = [
    {
        label: "Overview",
        content: <OverviewTab
            title="Keno Game Fairness"
            paragraphs={[
                "Keno is a lottery-style game where players select up to 15 numbers from a grid of 40. The game then randomly draws 10 numbers, and players win based on how many of their selected numbers match the drawn numbers.",
                "Every draw is provably fair, meaning you can verify that the results were truly random and not manipulated. The game uses cryptographic algorithms to ensure complete transparency and fairness."
            ]}
            features={[
                "Select 1-15 numbers from a 40-number grid",
                "10 numbers are drawn each round",
                "Payouts based on matches and difficulty level",
                "Provably fair random number generation"
            ]}
        />,
    },
    {
        label: "Seeds",
        content: <SeedsTab />,
    },
    {
        label: "Verify",
        content: <VerifyTab defaultGame="Keno" />,
    },
];
