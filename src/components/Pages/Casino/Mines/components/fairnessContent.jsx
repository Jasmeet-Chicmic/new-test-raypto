import React from "react";
import { SeedsTab, VerifyTab } from "../../../../Common/FairnessCommonTabs";


// Example fairness content for Mines game
// This can be passed to GameHeaderBar as fairnessContent prop
export const minesFairnessContent = [
    {
        label: "Overview",
        content: (
            <div>
                <h3>Solving the Trust Issue with Online Gambling</h3>
                <p>
                    Players set their bet amount to play with during a round of Mines
                    (also known as Minesweeper). The bet amount can be anything ranging
                    between 1-24. There are 25 tiles where gems and mines can be distributed.
                </p>
                <p>
                    The gameplay resembles the beloved Minesweeper game, with the placement
                    of mines and gems being random and betting mechanics included for any
                    that choose to play. The Mines game is enjoyed by players on a regular
                    basis. The average monthly bets on Mines (also known as Minesweeper)
                    reaches as high as 53,649,127. The average unique users on Mines each
                    month, eaches as high as 201,479 per month.
                </p>
                <div className="highlight-box">
                    <p>
                        The average monthly bets on Mines are 53,649,127. The average unique
                        users on Mines each month, eaches as high as 201,479 per month.
                    </p>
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
        content: <VerifyTab
            defaultGame="Mines"
            gameSpecificFields={(game) => (
                game === "Mines" && (
                    <div className="input-group">
                        <label className="input-label">Mines</label>
                        <div className="input-wrapper">
                            <select className="select-field">
                                <option value="3">3</option>
                                <option value="5">5</option>
                                <option value="7">7</option>
                                <option value="10">10</option>
                            </select>
                        </div>
                    </div>
                )
            )}
        />,
    },
];
