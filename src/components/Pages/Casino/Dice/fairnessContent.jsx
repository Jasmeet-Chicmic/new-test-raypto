import React from "react";
import { OverviewTab, SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Dice game
export const diceFairnessContent = [
    {
        label: "Overview",
        content: <OverviewTab
            title="Dice Game Fairness"
            paragraphs={[
                "Dice is a classic game where players predict whether the dice roll will be over or under a chosen number (0-99.9). Players can adjust their win chance by moving the slider, with higher risk offering higher potential rewards.",
                "Every dice roll is provably fair, using cryptographic algorithms to ensure that the result is truly random and cannot be manipulated. You can verify any game result to confirm its fairness."
            ]}
            features={[
                "Choose \"Roll Over\" or \"Roll Under\"",
                "Set your target number (0.1 to 99.9)",
                "Adjust win chance from 0.1% to 99%",
                "Provably fair dice roll generation"
            ]}
        />,
    },
    {
        label: "Seeds",
        content: <SeedsTab />,
    },
    {
        label: "Verify",
        content: <VerifyTab defaultGame="Dice" />,
    },
];
