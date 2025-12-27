import React from "react";
import styled from "styled-components";
import { useTranslation, Trans } from "react-i18next";
import IMAGES from "../../../../../assets/images";

const TowerDescription = () => {
    const { t } = useTranslation();
    const description = t("games.tower.description", { returnObjects: true }) || {};
    const tags = description.tags || [];

    return (
        <Container className="games-description !p-8">
            <div className="header-section">
                <div className="game-image">
                    <img loading="lazy" src={IMAGES.TowerCover || "https://via.placeholder.com/200x260?text=Tower"} alt="Dragon Tower" className="game-image" />
                </div>
                <div className="header-content">
                    <div className="tags">
                        {tags.map((tag, index) => (
                            <span key={index} className="tag">{tag}</span>
                        ))}
                    </div>

                    <p>
                        <Trans i18nKey="games.tower.description.paragraphs.0">
                            Work your way up the Dragon Tower levels and reveal eggs along the way to earn some seriously big wins, in our exciting Raypto Original online casino game!
                        </Trans>
                    </p>

                    <p>
                        <Trans i18nKey="games.tower.description.paragraphs.1">
                            Find out how to play this <a href="#">dragon-themed game</a> at the <a href="#">Raypto Casino</a> today!
                        </Trans>
                    </p>
                </div>
            </div>

            <h2>{description.whatIsTowerTitle}</h2>
            <p>
                <Trans i18nKey="games.tower.description.whatIsTowerParagraphs.0">
                    Dragon Tower is our very own <a href="#">Raypto Original</a> casino game with an <a href="#">oriental theme</a>. It's an exciting game offering a super straightforward gameplay experience, giving you a chance to progress through the game while unlocking some big <a href="#">multipliers</a> along the way.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.whatIsTowerParagraphs.1">
                    It's one of a number of popular games by Raypto, alongside the likes of classics <a href="#">Limbo</a>, <a href="#">Hilo</a>, <a href="#">Mines</a>, <a href="#">Crash</a>, <a href="#">Keno</a>, <a href="#">Chicken</a>, and <a href="#">Wheel</a>, all of which are available to play at <a href="#">Raypto.com</a>.
                </Trans>
            </p>

            <h2>{description.howToPlayTitle}</h2>
            <p>
                <Trans i18nKey="games.tower.description.howToPlayParagraphs.0">
                    The first thing to decide before playing Dragon Tower is how much you would like to bet per game, considering the permitted <a href="#">betting limits</a>.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.howToPlayParagraphs.1">
                    The game is unique in many respects, and you can even set the level of difficulty for the gameplay, choosing easy, medium, hard, expert, or master.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.howToPlayParagraphs.2">
                    The aim of the game is to guess which tiles in each row the dragon eggs will appear. If you guess correctly, you can earn an instant payout or move up to the next level, unlocking multipliers as you go.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.howToPlayParagraphs.3">
                    You can pick the boxes yourself or activate the auto-pick feature to do it for you. This is a <a href="#">provably fair game</a> with a unique gameplay experience.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.howToPlayParagraphs.4">
                    Check out our ultimate <a href="#">how to play Dragon Tower guide</a> on the <a href="#">Raypto Blog</a> for a detailed guide of our best tips to play.
                </Trans>
            </p>

            <h2>{description.basicRulesTitle}</h2>
            <p>
                <Trans i18nKey="games.tower.description.basicRulesParagraphs.0">
                    Dragon Tower takes place across a grid with individual tiles. The size of the grid (linked to the game's difficulty level) determines how many tiles are in play at any given time.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.basicRulesParagraphs.1">
                    As well as fewer boxes, the more advanced levels come with bigger multipliers that are added to your wins as you progress up the tower towards the dragon.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.basicRulesParagraphs.2">
                    Each time you click on a segment to reveal a dragon egg, you move up a level and unlock a higher multiplier. You are then given a chance to cash out.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.basicRulesParagraphs.3">
                    If you proceed and fail to reveal a dragon egg with your next selection, you will lose the multiplier and return to zero.
                </Trans>
            </p>

            <h2>{description.bettingOptionsTitle}</h2>
            <p>
                {description.bettingOptionsText}
            </p>

            <h2>{description.payoutsTitle}</h2>
            <p>
                <Trans i18nKey="games.tower.description.payoutsParagraphs.0">
                    Dragon Tower offers multipliers that increase each time you move up a line on the game grid. As mentioned, the higher the difficulty, the higher the multipliers offered.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.payoutsParagraphs.1">
                    This game has a theoretical <a href="#">return to player percentage</a> of 98%, meaning that the Dragon Tower <a href="#">house edge</a> is just 2%.
                </Trans>
            </p>

            <h2>{description.strategiesTitle}</h2>
            <p>
                <Trans i18nKey="games.tower.description.strategiesParagraphs.0">
                    Dragon Tower offers you the chance to set the difficulty level before placing your bets. Here are some tips to help you get started on Dragon Tower at Raypto.com:
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.strategiesParagraphs.1">
                    Dragon Tower is a provably fair game of luck, and strategy will only take you so far. Be mindful that you can win and lose in this game in equal measure.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.strategiesParagraphs.2">
                    Study the game rules and understand the difficulty levels before placing your bets.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.strategiesParagraphs.3">
                    The cash-out option is the most important feature in Dragon Tower – deciding when to cash out and when to go for the next multiplier is hugely important and can make or break your strategy.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.strategiesParagraphs.4">
                    Read through our <a href="#">online casino betting guide</a> if you're new to Raypto Original, as it provides some useful information to inform your betting strategy.
                </Trans>
            </p>

            <h2>{description.depositTitle}</h2>
            <p>
                <Trans i18nKey="games.tower.description.depositParagraphs.0">
                    You can play Dragon Tower at Raypto online casino by accessing your account using secured login methods such as <a href="#">using a passkey</a> and depositing in a local currency or via cryptocurrencies.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.depositParagraphs.1">
                    Right now, you can play at Raypto.com with the following local currencies – ARS, CLP, CAD, BRL, JPY, INR and, TRY. and PEN. Depending on your preferences, you can also view your balance in numerous other currencies too. You can find more information about our <a href="#">local currency options</a> on our community forum, as well as our <a href="#">local currency payment guide</a>.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.depositParagraphs.2">
                    We have a great selection of guides on how to deposit with <a href="#">Canadian Dollars</a>, <a href="#">Japanese Yen</a>, <a href="#">Turkish Lira</a>, <a href="#">Vietnamese Dong</a>, <a href="#">Argentine Pesos</a> <a href="#">Chilean Pesos</a>, <a href="#">Mexican Pesos</a>, <a href="#">USD in Ecuador</a> and <a href="#">Indian Rupees</a>.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.depositParagraphs.3">
                    To play Dragon Tower with crypto, you can easily deposit crypto units into your account using coins like <a href="#">BTC</a>, <a href="#">ETH</a>, <a href="#">USDT</a>, <a href="#">EOS</a>, <a href="#">Doge</a>, <a href="#">BUSD</a> <a href="#">LTC</a>, <a href="#">SOL</a>, <a href="#">TRX</a> and more. You can find the full <a href="#">list of available cryptocurrencies</a>, as well as our recommendations and <a href="#">guide for choosing the right coin for you</a>. When you're ready, you can use fast, easy and reliable <a href="#">crypto exchange platforms</a> such as <a href="#">Mesh</a> or use such as <a href="#">Moonpay</a> and <a href="#">Swapped.com</a> to <a href="#">buy your chosen crypto</a>.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.depositParagraphs.4">
                    Raypto offers live support to players via our <a href="#">customer support staff</a> for help with issues like <a href="#">depositing and withdrawing units</a> and more.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.depositParagraphs.5">
                    Learn how to use the <a href="#">Raypto Vault</a> to securely store your funds online for all future gameplay at Raypto Casino. You can also read our <a href="#">crypto security guide</a> to learn more about keeping your funds safe and secure at Raypto.com.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.depositParagraphs.6">
                    Please always remember to bet within your means and <a href="#">gamble responsibly</a>. You can find out how to stay in control with our <a href="#">Raypto Smart guidelines</a>. You can also use our <a href="#">monthly budget calculator</a> and <a href="#">betting limit guide</a> to determine how much of your disposable income you can afford to allocate to gambling.
                </Trans>
            </p>

            <h2>{description.popularGamesTitle}</h2>
            <p>
                <Trans i18nKey="games.tower.description.popularGamesParagraphs.0">
                    If you have enjoyed the gameplay in Dragon Tower, you can check out other popular Raypto Original games that are loved by online casino players worldwide, including <a href="#">Dice</a>, <a href="#">Slide</a>, <a href="#">Slots</a>, <a href="#">Plinko</a>, <a href="#">Limbo</a>, <a href="#">Mines</a>, <a href="#">Crash</a>, <a href="#">Hilo</a>, <a href="#">Keno</a>, <a href="#">Tome of Life</a>, <a href="#">Bars</a>, <a href="#">Pump</a>, <a href="#">Cases</a>, <a href="#">Flip</a>, <a href="#">Rock Paper Scissors</a>, <a href="#">Snakes</a>, <a href="#">Packs</a>, <a href="#">Darts</a>, <a href="#">Tarot</a>, <a href="#">Chicken</a>, and <a href="#">Diamonds</a>!
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.popularGamesParagraphs.1">
                    You can also browse through our extensive game library that includes our <a href="#">best</a> <a href="#">slots</a>, <a href="#">cards</a>, and <a href="#">table games</a> for more unrivaled casino gaming online.
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.popularGamesParagraphs.2">
                    Don't forget to check out our <a href="#">promos page</a> for added win potential. Enter <a href="#">Raypto's Weekly Raffle</a> for random mega wins, or, <a href="#">Conquer the Casino</a> and play to win a share of $50,000!
                </Trans>
            </p>

            <p>
                <Trans i18nKey="games.tower.description.popularGamesParagraphs.3">
                    If you haven't already joined the <a href="#">Raypto VIP Club</a>, read up on how to join this exclusive club on our blog, our <a href="#">FAQs page</a> and discover how you could earn <a href="#">members-only rewards</a> such as having your very own <a href="#">dedicated VIP Host</a> and bonuses like <a href="#">rakeback</a> and <a href="#">reloads</a>.
                </Trans>
            </p>
        </Container>
    );
};

export default TowerDescription;

const Container = styled.div`
  
`;
