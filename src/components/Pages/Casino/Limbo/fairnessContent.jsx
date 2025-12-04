import React from "react";
import { OverviewTab, SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Limbo game
export const limboFairnessContent = [
    {
        label: "Overview",
        content: <OverviewTab
            title="Limbo Game Fairness"
            paragraphs={[
                "Limbo is a simple yet exciting game where players set a target multiplier and bet on whether the game will crash above or below that target. The higher the target multiplier, the lower the win chance, but the bigger the potential payout.",
                "Every round is provably fair, using cryptographic algorithms to ensure that the crash point is truly random and cannot be manipulated. You can verify any game result to confirm its fairness."
            ]}
            features={[
                "Set your target multiplier (1.01× to 100×)",
                "Win if the crash point is above your target",
                "Higher targets = lower win chance, higher payout",
                "Provably fair crash point generation"
            ]}
        />,
    },
    {
        label: "Seeds",
        content: <SeedsTab />,
    },
    {
        label: "Verify",
        content: <VerifyTab defaultGame="Limbo" />,
    },
];
