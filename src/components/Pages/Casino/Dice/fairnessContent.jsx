import React from "react";
import { SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Dice game
export const diceFairnessContent = [
    {
        label: "Overview",
        content: (
            <div>
                <h3>Dice Game Fairness</h3>
                <p>
                    Dice is a classic game where players predict whether the dice roll will be
                    over or under a chosen number (0-99.9). Players can adjust their win chance
                    by moving the slider, with higher risk offering higher potential rewards.
                </p>
                <p>
                    Every dice roll is provably fair, using cryptographic algorithms to ensure
                    that the result is truly random and cannot be manipulated. You can verify
                    any game result to confirm its fairness.
                </p>
                <div className="highlight-box">
                    <p><strong>Game Features:</strong></p>
                    <ul style={{ paddingLeft: "20px", marginTop: "8px" }}>
                        <li>Choose "Roll Over" or "Roll Under"</li>
                        <li>Set your target number (0.1 to 99.9)</li>
                        <li>Adjust win chance from 0.1% to 99%</li>
                        <li>Provably fair dice roll generation</li>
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
        content: <VerifyTab defaultGame="Dice" />,
    },
];
