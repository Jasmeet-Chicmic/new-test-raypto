import React from "react";
import { SeedsTab, VerifyTab } from "../../../Common/FairnessCommonTabs";

// Fairness content for Keno game
export const kenoFairnessContent = [
    {
        label: "Overview",
        content: (
            <div>
                <h3>Keno Game Fairness</h3>
                <p>
                    Keno is a lottery-style game where players select up to 15 numbers from a grid of 40.
                    The game then randomly draws 10 numbers, and players win based on how many of their
                    selected numbers match the drawn numbers.
                </p>
                <p>
                    Every draw is provably fair, meaning you can verify that the results were truly random
                    and not manipulated. The game uses cryptographic algorithms to ensure complete
                    transparency and fairness.
                </p>
                <div className="highlight-box">
                    <p><strong>Game Features:</strong></p>
                    <ul style={{ paddingLeft: "20px", marginTop: "8px" }}>
                        <li>Select 1-15 numbers from a 40-number grid</li>
                        <li>10 numbers are drawn each round</li>
                        <li>Payouts based on matches and difficulty level</li>
                        <li>Provably fair random number generation</li>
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
        content: <VerifyTab defaultGame="Keno" />,
    },
];
