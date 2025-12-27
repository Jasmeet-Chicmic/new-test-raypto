import React from "react";
import styled from "styled-components";
import { useTranslation, Trans } from "react-i18next";
import IMAGES from "../../../../../assets/images";

const LimboDescription = () => {
    const { t } = useTranslation();
    const description = t("games.limbo.description", { returnObjects: true }) || {};
    const tags = description.tags || [];

    return (
        <Container className="games-description !p-8">
            <div className="header-section">
                <div className="game-image">
                    <img loading="lazy" src={IMAGES.LimboCover || "https://via.placeholder.com/200x260?text=Limbo"} alt="Limbo" className="game-image" />
                </div>
                <div className="header-content">
                    <div className="tags">
                        {tags.map((tag, index) => (
                            <span key={index} className="tag">{tag}</span>
                        ))}
                    </div>

                    <p>
                        <Trans i18nKey="games.limbo.description.paragraphs.0">
                            Limbo is an online casino game that offers unrivalled gameplay and some seriously big wins. This is a <a href="#">Raypto original game</a> with an exceptionally high maximum potential win of 1,000,000x your Raypto up for grabs.
                        </Trans>
                    </p>

                    <p>
                        <Trans i18nKey="games.limbo.description.paragraphs.1">
                            Fundamentally, the game is based on <a href="#">dice</a> but is set up slightly differently to ensure there are no upward limits and you can experience the gameplay from a linear playing field.
                        </Trans>
                    </p>

                    <p>
                        <Trans i18nKey="games.limbo.description.paragraphs.2">
                            Learn more about <a href="#">how to play Limbo</a>, and discover why it's recommended as one of our <a href="#">best games</a> at <a href="#">Raypto Casino</a>!
                        </Trans>
                    </p>
                </div>
            </div>

            <h2>{description.howToPlayTitle}</h2>
            <p>
                {t("games.limbo.description.howToPlayParagraphs.0")}
            </p>

            <h3>{description.betAmountTitle}</h3>
            <p>{t("games.limbo.description.howToPlayParagraphs.1")}</p>

            <h3>{description.targetPayoutTitle}</h3>
            <p>{t("games.limbo.description.howToPlayParagraphs.2")}</p>

            <p>
                {t("games.limbo.description.howToPlayParagraphs.3")}
            </p>

            <p>
                {t("games.limbo.description.howToPlayParagraphs.4")}
            </p>

            <h2>{description.howItWorksTitle}</h2>
            <p>
                {t("games.limbo.description.howItWorksParagraphs.0")}
            </p>

            <p>
                {t("games.limbo.description.howItWorksParagraphs.1")}
            </p>

            <p>
                {t("games.limbo.description.howItWorksParagraphs.2")}
            </p>

            <h2>{description.bettingOptionsTitle}</h2>
            <p>
                <Trans i18nKey="games.limbo.description.bettingOptionsParagraphs.0">
                    While most people play Limbo with Bitcoin, you can <a href="#">deposit a wide variety of cryptocurrencies</a> at Raypto.com to play this popular online casino game.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.limbo.description.bettingOptionsParagraphs.1">
                    You can find more information about our <a href="#">local currency options</a> on our community forum, as well as our <a href="#">local currency payment guide</a> for fiat players.
                </Trans>
            </p>

            <p>
                {t("games.limbo.description.bettingOptionsParagraphs.2")}
            </p>

            <h2>{description.payoutsTitle}</h2>
            <p>
                {t("games.limbo.description.payoutsParagraphs.0")}
            </p>

            <p>
                {t("games.limbo.description.payoutsParagraphs.1")}
            </p>

            <h2>{description.strategiesTitle}</h2>
            <p>
                {t("games.limbo.description.strategiesParagraphs.0")}
            </p>

            <p>
                {t("games.limbo.description.strategiesParagraphs.1")}
            </p>

            <h2>{description.depositTitle}</h2>
            <p>
                {t("games.limbo.description.depositIntro")}
            </p>

            <p>
                <strong>{t("games.limbo.description.steps.0").split(" - ")[0]}</strong> - {t("games.limbo.description.steps.0").split(" - ")[1]}
            </p>

            <p>
                <strong>{t("games.limbo.description.steps.1").split(" - ")[0]}</strong> - {t("games.limbo.description.steps.1").split(" - ")[1]}
            </p>

            <p>
                <strong>{t("games.limbo.description.steps.2").split(" - ")[0]}</strong> - {t("games.limbo.description.steps.2").split(" - ")[1]}
            </p>

            <p>
                <strong>{t("games.limbo.description.steps.3").split(" - ")[0]}</strong> - <Trans i18nKey="games.limbo.description.steps.3">Step 4 (Optional) - If you wish to make a deposit via fiat currency, you can buy crypto for Raypto via <a href="#">Moonpay</a>.</Trans>
            </p>

            <p>
                <Trans i18nKey="games.limbo.description.depositFooter.0">
                    Learn more about deposit and withdrawal methods for online gaming and betting, with our <a href="#">online payment methods guide</a> at Raypto.com.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.limbo.description.depositFooter.1">
                    Raypto also offers live support to players via our customer support staff for help with issues regarding Limbo, or any other casino games, including table games, live dealer games, and slots.
                </Trans>
            </p>

            <p>
                {t("games.limbo.description.depositFooter.2")}
            </p>

            <h2>{description.otherGamesTitle}</h2>
            <p>
                <Trans i18nKey="games.limbo.description.otherGamesParagraphs.0">
                    In addition to Limbo, be sure to check out our wide range of <a href="#">newest releases</a> and more exclusive Raypto original games, including <a href="#">Plinko</a>, <a href="#">Mines</a>, <a href="#">Crash</a>, <a href="#">Hilo</a>, <a href="#">Keno</a>, <a href="#">Dragon Tower</a>, <a href="#">Tome of Life</a>, <a href="#">Scarab Spin</a>, and more desktop and mobile games!
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.limbo.description.otherGamesParagraphs.1">
                    To get the most out of your online gaming experience at Raypto.com, browse all the latest <a href="#">casino bonuses and promotions</a> that you can access to supplement your bankroll and increase your chances of winning big.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.limbo.description.otherGamesParagraphs.2">
                    It's important to remember to only bet within your means and stay <a href="#">Raypto Smart</a>. Use our <a href="#">monthly budget calculator</a> to help monitor your spending habits and learn more tips about betting online with our <a href="#">responsible gambling guide</a>.
                </Trans>
            </p>
        </Container>
    );
};

export default LimboDescription;

const Container = styled.div`
`;
