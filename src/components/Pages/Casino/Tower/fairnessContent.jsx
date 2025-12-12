import React from "react";
import { OverviewTab, SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Tower (Dragon Tower) game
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
