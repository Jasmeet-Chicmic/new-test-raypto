import React from "react";
import { SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Limbo game
export const limboFairnessContent = [
    {
        label: "Overview",
        content: (
            <div>
                <h3>Limbo Game Fairness</h3>
                <p>
                    Limbo is a simple yet exciting game where players set a target multiplier and
                    bet on whether the game will crash above or below that target. The higher the
                    target multiplier, the lower the win chance, but the bigger the potential payout.
                </p>
                <p>
                    Every round is provably fair, using cryptographic algorithms to ensure that
                    the crash point is truly random and cannot be manipulated. You can verify
                    any game result to confirm its fairness.
                </p>
                <div className="highlight-box">
                    <p><strong>Game Features:</strong></p>
                    <ul style={{ paddingLeft: "20px", marginTop: "8px" }}>
                        <li>Set your target multiplier (1.01× to 100×)</li>
                        <li>Win if the crash point is above your target</li>
                        <li>Higher targets = lower win chance, higher payout</li>
                        <li>Provably fair crash point generation</li>
                    </ul>
                </div>
                <a href="#" className="learn-more-btn">
                    Learn More
                </a>
            </div>
        ),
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
