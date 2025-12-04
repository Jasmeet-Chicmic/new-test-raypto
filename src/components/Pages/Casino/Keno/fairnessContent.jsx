import React from "react";
import { OverviewTab, SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Keno game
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
