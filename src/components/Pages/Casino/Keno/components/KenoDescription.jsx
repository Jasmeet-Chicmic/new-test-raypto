import React from "react";
import styled from "styled-components";
import { useTranslation, Trans } from "react-i18next";
import IMAGES from "../../../../../assets/images";
const KenoDescription = () => {
    const { t } = useTranslation();
    const description = t("games.keno.description", { returnObjects: true }) || {};
    const tags = description.tags || [];

    return (
        <Container className="games-description !p-8">
            <div className="header-section">
                <div className="game-image">
                    <img loading="lazy" src={IMAGES.KenoCover || "https://via.placeholder.com/200x260?text=Keno"} alt="Keno" className="game-image" />
                </div>
                <div className="header-content">
                    <div className="tags">
                        {tags.map((tag, index) => (
                            <span key={index} className="tag">{tag}</span>
                        ))}
                    </div>

                    <p>
                        <Trans i18nKey="games.keno.description.paragraphs.0">
                            Enjoy the best fast-paced online keno game at <a href="#">Raypto Casino</a>, that's easy to play and fun to win!
                        </Trans>
                    </p>

                    <p>
                        <Trans i18nKey="games.keno.description.paragraphs.1">
                            Keno is a game of chance, similar to the lottery and <a href="#">bingo</a>, and extremely popular amongst modern casinos. In traditional keno, you can choose 10-20 numbers ranging from 1-80. After making your selection and placing your bets, 20 numbers are randomly drawn, and if you've picked correctly, you will receive your winnings based on the associated pay table.
                        </Trans>
                    </p>

                    <p>
                        <Trans i18nKey="games.keno.description.paragraphs.2">
                            The game has its roots in ancient China but has become one of the most popular games today at online and brick-and-mortar casinos. Although traditional keno is still extremely popular, many keno variations, such as our <a href="#">Raypto Original</a>, is additional fun for players!
                        </Trans>
                    </p>

                    <p>
                        <Trans i18nKey="games.keno.description.paragraphs.3">
                            You can play keno online at Raypto Casino, and thanks to our effortless deposit process, you can start playing in no time.
                        </Trans>
                    </p>

                    <p>
                        <Trans i18nKey="games.keno.description.paragraphs.4">
                            So, if you're keen to enjoy a straightforward yet super engaging online game, read on to find out what you need to get started. Delve even deeper with our comprehensive guide on <a href="#">how to play keno</a>.
                        </Trans>
                    </p>
                </div>
            </div>

            <h2>{description.historyTitle}</h2>
            <p>
                {t("games.keno.description.historyParagraphs.0")}
            </p>
            <p>
                {t("games.keno.description.historyParagraphs.1")}
            </p>
            <p>
                {t("games.keno.description.historyParagraphs.2")}
            </p>
            <p>
                {t("games.keno.description.historyParagraphs.3")}
            </p>
            <p>
                {t("games.keno.description.historyParagraphs.4")}
            </p>
            <p>
                {t("games.keno.description.historyParagraphs.5")}
            </p>
            <p>
                {t("games.keno.description.historyParagraphs.6")}
            </p>
            <p>
                {t("games.keno.description.historyParagraphs.7")}
            </p>

            <h2>{description.traditionalTitle}</h2>
            <p>
                <Trans i18nKey="games.keno.description.traditionalParagraphs.0">
                    In many respects, keno is one of the simplest games you can play at <a href="#">Raypto.com</a>. In traditional games, your job is to select the number of consecutive draws (10-20 numbers) on a sheet of paper, ranging from 1-80. In this regard, it's similar to bingo and lottery games.
                </Trans>
            </p>
            <p>
                {t("games.keno.description.traditionalParagraphs.1")}
            </p>
            <p>
                {t("games.keno.description.traditionalParagraphs.2")}
            </p>
            <p>
                {t("games.keno.description.traditionalParagraphs.3")}
            </p>

            <h2>{description.howToPlayTitle}</h2>
            <p>
                <Trans i18nKey="games.keno.description.howToPlayParagraphs.0">
                    As is the case with <a href="#">online slots</a> and <a href="#">table games</a>, online keno is extremely popular today. In online keno, the structure and objectives of the game remain the same.
                </Trans>
            </p>
            <p>
                <Trans i18nKey="games.keno.description.howToPlayParagraphs.1">
                    The main difference is that online keno games rely on a <a href="#">random number generator (RNG)</a> to reveal the winning numbers instead of a draw, which is the case in traditional keno.
                </Trans>
            </p>
            <p>
                {t("games.keno.description.howToPlayParagraphs.2")}
            </p>
            <p>
                <Trans i18nKey="games.keno.description.howToPlayParagraphs.3">
                    One of the best things about online keno is that you can play wherever you are, and you don't need to wait for carrier pigeons to bring you the results! Instead, you can easily make your selections at the Raypto Casino and learn how much you stand to win within seconds, with keno bonus offers and <a href="#">casino promotions</a> available at Raypto.
                </Trans>
            </p>
            <p>
                <Trans i18nKey="games.keno.description.howToPlayParagraphs.4">
                    Before playing keno online, remember that it's a game of luck. It's not like certain <a href="#">card games</a> that incorporate an element of skill and strategy, as the result of keno is based on a random number generator. However, there are still tips and tricks that can be incorporated, especially when playing the <a href="#">free demo game</a>!
                </Trans>
            </p>
            <p>
                <Trans i18nKey="games.keno.description.howToPlayParagraphs.5">
                    Once you've had a go at our exciting keno game, play around with more Raypto Original casino games online, including <a href="#">Limbo</a>, <a href="#">Dice</a>, <a href="#">Plinko</a>, <a href="#">Mines</a>, and <a href="#">Crash</a>!
                </Trans>
            </p>
            <p>
                <Trans i18nKey="games.keno.description.howToPlayParagraphs.6">
                    Also check out our range of <a href="#">video bingo games</a>, and learn more with our <a href="#">guide to playing casino bingo</a>.
                </Trans>
            </p>

            <h2>{description.variationsTitle}</h2>
            <p>{description.variationsIntro}</p>

            <h3>{description.powerKenoTitle}</h3>
            <p>{description.powerKenoText}</p>

            <h3>{description.miniKenoTitle}</h3>
            <p>{description.miniKenoText}</p>

            <h3>{description.wayTicketTitle}</h3>
            <p>{description.wayTicketText}</p>

            <h3>{description.progressiveTitle}</h3>
            <p>{description.progressiveText}</p>

            <h3>{description.bonusSpotTitle}</h3>
            <p>{description.bonusSpotText}</p>

            <h3>{description.liveDealerTitle}</h3>
            <p>{description.liveDealerText}</p>

            <p>
                <Trans i18nKey="games.keno.description.variationsFooter">
                    You can discover similar lottery-style and chance games in our <a href="#">guide to the best online lottery games on Raypto</a>!
                </Trans>
            </p>

            <h2>{description.tipsTitle}</h2>
            <p>{description.tipsIntro}</p>

            <h3>{description.checkPayTableTitle}</h3>
            <p>{description.checkPayTableText}</p>

            <h3>{description.knowLimitsTitle}</h3>
            <p>
                <Trans i18nKey="games.keno.description.knowLimitsText">
                    Due to the pace of keno, it can be easy to get carried away when playing online. Make sure you know your limits, stay <a href="#">Raypto Smart</a> and call it a time when you've played with your set amount. We've developed a <a href="#">budget calculator</a> and <a href="#">responsible gaming resources</a> to help you stay in control.
                </Trans>
            </p>

            <h3>{description.trustedCasinoTitle}</h3>
            <p>
                <Trans i18nKey="games.keno.description.trustedCasinoText">
                    When playing online keno, be sure to play at a trusted online casino like Raypto.com to ensure a seamless online gaming experience. Check out our <a href="#">online casino guide</a> to learn what to look out for.
                </Trans>
            </p>

            <h3>{description.randomGameTitle}</h3>
            <p>{description.randomGameText}</p>

            <h2>{description.depositTitle}</h2>
            <p>
                <Trans i18nKey="games.keno.description.depositIntro">
                    Playing keno online for local currencies, <a href="#">Bitcoin</a> or <a href="#">other available cryptocurrencies</a> is easy on the Raypto casino. You can deposit funds into your Raypto.com account by following these simple steps listed below:
                </Trans>
            </p>
            <p>
                <strong>{t("games.keno.description.steps.0").split(" - ")[0]}</strong> - {t("games.keno.description.steps.0").split(" - ")[1]}
            </p>
            <p>
                <strong>{t("games.keno.description.steps.1").split(" - ")[0]}</strong> - <Trans i18nKey="games.keno.description.steps.1">Step 2 - Choose the method which suits your needs. We offer many supported currencies including Bitcoin (BTC), Ethereum (ETH), Dogecoin (Doge) and many more. You can find more information about our <a href="#">local currency options</a> on our community forum, as well as our <a href="#">local currency payment guide</a>.</Trans>
            </p>
            <p>
                <strong>{t("games.keno.description.steps.2").split(" - ")[0]}</strong> - {t("games.keno.description.steps.2").split(" - ")[1]}
            </p>
            <p>
                <strong>{t("games.keno.description.steps.3").split(" - ")[0]}</strong> - <Trans i18nKey="games.keno.description.steps.3">Step 4 (Optional) - If you need to deposit fiat currency, you can buy crypto for Raypto via <a href="#">Moonpay</a>.</Trans>
            </p>

            <h2>{description.promotionsTitle}</h2>
            <p>
                <Trans i18nKey="games.keno.description.promotionsParagraphs.0">
                    The best way to enjoy Raypto Original games is with a bankroll boost. You can access the <a href="#">current promotions</a> to play these games including <a href="#">daily races</a>, <a href="#">weekly raffles</a>, and <a href="#">Drops and Wins</a> to keep your bankroll full.
                </Trans>
            </p>
            <p>
                <Trans i18nKey="games.keno.description.promotionsParagraphs.1">
                    We also invite you to learn more about the <a href="#">exclusive rewards</a> available via the <a href="#">Raypto VIP Club</a> to access great value promotions and offers as you play. Check out our <a href="#">Raypto VIP Club FAQs</a> for more information and discover how you could earn members-only rewards such as a <a href="#">dedicated VIP Host</a>, <a href="#">rakeback</a> and <a href="#">reload bonuses</a>!
                </Trans>
            </p>
            <p>
                <Trans i18nKey="games.keno.description.promotionsParagraphs.2">
                    Raypto provides information on our <a href="#">help center</a> as well as <a href="#">live support</a> and assistance from our support staff - whether it has to do with account deposits or slots game access, we are here to help!
                </Trans>
            </p>
            <p>
                {t("games.keno.description.promotionsParagraphs.3")}
            </p>
        </Container>
    );
};

export default KenoDescription;

const Container = styled.div`
  
`;

