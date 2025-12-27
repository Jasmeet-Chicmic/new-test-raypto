import React from "react";
import { useTranslation } from "react-i18next";
import { OverviewTab, SeedsTab, VerifyTab } from "../../../../Common/FairnessCommonTabs";

// Fairness content for Mines game - now a hook to support translations
export const useMinesFairnessContent = () => {
    const { t } = useTranslation();

    return [
        {
            label: t("games.fairness.tabs.overview"),
            content: <OverviewTab
                title={t("games.fairness.mines.title")}
                paragraphs={[
                    t("games.fairness.mines.paragraph1"),
                    t("games.fairness.mines.paragraph2")
                ]}
                highlightContent={
                    <p>{t("games.fairness.mines.highlight")}</p>
                }
            />,
        },
        {
            label: t("games.fairness.tabs.seeds"),
            content: <SeedsTab />,
        },
        {
            label: t("games.fairness.tabs.verify"),
            content: <VerifyTab
                defaultGame="Mines"
                gameSpecificFields={(game) => (
                    game === "Mines" && (
                        <div className="input-group">
                            <label className="input-label">{t("games.mines.mines")}</label>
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
};

// Keep legacy export for backward compatibility
export const minesFairnessContent = [
    {
        label: "Overview",
        content: <OverviewTab
            title="Solving the Trust Issue with Online Gambling"
            paragraphs={[
                "Players set their bet amount to play with during a round of Mines (also known as Minesweeper). The bet amount can be anything ranging between 1-24. There are 25 tiles where gems and mines can be distributed.",
                "The gameplay resembles the beloved Minesweeper game, with the placement of mines and gems being random and betting mechanics included for any that choose to play. The Mines game is enjoyed by players on a regular basis. The average monthly bets on Mines (also known as Minesweeper) reaches as high as 53,649,127. The average unique users on Mines each month, eaches as high as 201,479 per month."
            ]}
            highlightContent={
                <p>
                    The average monthly bets on Mines are 53,649,127. The average unique
                    users on Mines each month, eaches as high as 201,479 per month.
                </p>
            }
        />,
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
