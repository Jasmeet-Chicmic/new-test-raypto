import React from "react";
import styled from "styled-components";
import IMAGES from "../../../../../assets/images";
import GameInfoTable from "../../../../Common/GameInfoTable/GameInfoTable";
import { useTranslation, Trans } from "react-i18next";

const DiceDescription = () => {
    const { t } = useTranslation();
    const description = t("games.dice.description", { returnObjects: true }) || {};
    const tags = description.tags || [];
    const paragraphs = description.paragraphs || [];
    const howToPlayParagraphs = description.howToPlayParagraphs || [];
    const exampleTableRows = description.exampleTable?.rows || [];
    const autobettingParagraphs = description.autobettingParagraphs || [];
    const strategiesParagraphs = description.strategiesParagraphs || [];
    const depositParagraphs = description.depositParagraphs || [];
    const steps = description.steps || [];
    return (
        <Container className="games-description !p-8">
            <div className="header-section">
                <div className="game-image">
                    <img loading="lazy" src={IMAGES.DiceCover || "https://via.placeholder.com/200x260?text=Dice"} height={256} width={140} alt="Dice" />
                </div>
                <div className="header-content">
                    <div className="tags">
                        {tags.map((tag, index) => (
                            <span key={index} className="tag">{tag}</span>
                        ))}
                    </div>


                    {paragraphs.map((_, index) => (
                        <p key={index}>
                            <Trans i18nKey={`games.dice.description.paragraphs.${index}`}>
                                {index === 0 && <>Dice is a Raypto Original casino game and is a simple game of chance with easy-to-understand betting mechanics for players to bet Bitcoin and other supported cryptocurrencies on the <a href="#">Raypto casino</a>.</>}
                                {index === 1 && <>Take your gambling further with our highly customisable settings for both single play and auto-betting.</>}
                                {index === 2 && <>With so many different configurations available, you can be assured that Dice caters for any type of crypto casino player!</>}
                                {index === 3 && <>Unlike other <a href="#">dice games</a> such as Craps or Sic Bo, Dice on Raypto.com is a virtual throw of a 100-sided dice and is very easy to pick up.</>}
                                {index === 4 && <>With betting games like dice online, the concept is simple and the possibilities are endless with a variety of betting options available to players to help manage their bankroll and implement dice betting strategies to their gameplay.</>}
                                {index === 5 && <>Similar to other Raypto Original games such as <a href="#">Plinko</a>, <a href="#">HiLo</a>, <a href="#">Crash</a>, <a href="#">Wheel</a> and <a href="#">Limbo</a>, players can control how volatile betting volatility and payouts are as well as auto betting options to manage adjustments based on profit and loss. Every Raypto Original game is provably fair, ensuring that our most popular game is Dice is a fun and fair online gambling experience with a 99% Return to Player (RTP) and only a 1% House Edge!</>}
                            </Trans>
                        </p>
                    ))}
                </div>
            </div>

            <h2>{description.howToPlayTitle}</h2>
            {howToPlayParagraphs.map((_, index) => (
                <p key={index}>
                    <Trans i18nKey={`games.dice.description.howToPlayParagraphs.${index}`}>
                        {index === 0 && <>Dice is a foundational game on the <a href="#">Raypto online casino</a> betting platform since 2017. With a virtual 100-side dice to roll, players can set the Roll Over/Roll Under amount which acts as a target for players to hit and win a round - controlling the Multiplier and Win Chance during a virtual roll of the dice in a betting round.</>}
                        {index === 1 && <>As the name implies, if players are in Roll Over mode, the aim is for the dice to hit the value higher than the Roll Over amount. For Roll Under it is vice versa - the game aims to roll a winning number lower than the Roll Under amount.</>}
                        {index === 2 && <>Players can see their expected profit on a winning Dice roll with the game interface based on their betting amount (Default: BTC) and how high the multiplier applies on a win based on the volatility set by the Roll Over/Roll Under target.</>}
                        {index === 3 && <>Setting the Roll Over amount higher increases the multiplier and payout on big wins, but also decreases the odds of winning a betting round, with the amount set to 50.50 for a clean 2x multiplier by default. Roll Over and Roll Under can be toggled at any time before betting.</>}
                    </Trans>
                </p>
            ))}

            <h3>{description.exampleTitle}</h3>
            <GameInfoTable
                title=""
                columns={[
                    { key: 'multiplier', isHeader: true },
                    { key: 'rollOver', isHeader: true },
                    { key: 'winChance', isHeader: true },
                ]}
                data={[
                    {
                        multiplier: t("games.dice.description.exampleTable.header.multiplier"),
                        rollOver: t("games.dice.description.exampleTable.header.rollOver"),
                        winChance: t("games.dice.description.exampleTable.header.winChance")
                    },
                    ...exampleTableRows
                ]}
            />

            <h2>{description.autobettingTitle}</h2>
            {autobettingParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}

            <h3>{description.betAmountTitle}</h3>
            <p>{description.betAmountText}</p>

            <h3>{description.numBetsTitle}</h3>
            <p>{description.numBetsText}</p>

            <h3>{description.onWinTitle}</h3>
            <p>{description.onWinText}</p>

            <h3>{description.onLossTitle}</h3>
            <p>{description.onLossText}</p>

            <h3>{description.stopProfitTitle}</h3>
            <p>{description.stopProfitText}</p>

            <h3>{description.stopLossTitle}</h3>
            <p>{description.stopLossText}</p>

            <p>{description.autobettingFooter}</p>

            <h2>{description.strategiesTitle}</h2>
            {strategiesParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}

            <h3>{description.martingaleTitle}</h3>
            <p>{description.martingaleText}</p>

            <h3>{description.delayedMartingaleTitle}</h3>
            <p>
                <Trans i18nKey="games.dice.description.delayedMartingaleText">
                    A modification of the traditional Martingale strategy, this method increases bet amount by 100% on every loss after a streak of 3 losses or more - resetting the bet amount on a win. This model is 3 conditions and is more of a stable gambling <a href="#">experience</a>.
                </Trans>
            </p>

            <h3>{description.paroliTitle}</h3>
            <p>{description.paroliText}</p>

            <h3>{description.dalembertTitle}</h3>
            <p>{description.dalembertText}</p>

            <p>
                <Trans i18nKey="games.dice.description.strategiesFooter">
                    The advanced tab allows players to set 'Conditions' to adjust bet amount based on certain scenarios, such as first win, a streak of wins, streak greater than x wins/losses etc. Most strategies are simply based on modifying the bet amount but with a game of Dice, other options are available such as adjusting the win chance, switching Roll Under/Roll Over, Resetting, and even stopping the autobet. The advanced autobetting has up to 3 conditions players can set and you can share some of your favourite strategies with <a href="#">Raypto's community</a> on Dice!
                </Trans>
            </p>

            <h2>{description.depositTitle}</h2>
            {depositParagraphs.map((_, index) => (
                <p key={index}>
                    <Trans i18nKey={`games.dice.description.depositParagraphs.${index}`}>
                        {index === 0 && <>Playing Dice for <a href="#">Bitcoin</a> or <a href="#">other available cryptocurrencies</a> or any casino game on the Raypto casino is simple to do. To deposit funds to your Raypto.com account to play Dice or other crypto casino games available on our platform, please follow the steps listed below:</>}
                        {index === 1 && <>Raypto provides live support and assistance from our customer support staff - whether it has to do with account deposits or accessing your favourite casino games, we will help you out!</>}
                        {index === 2 && <>Moonpay has <a href="#">many supported payment options</a> including Visa, MasterCard, Apple Pay, Google Pay and more to deposit cryptocurrency for online casino games and more. For a full list of supported payment options in your market, please refer to the Moonpay documentation.</>}
                        {index === 3 && <>Crypto such as Bitcoin (BTC), Ethereum (ETH) and more can be bet on the Dice casino game on Raypto as well as other casino games on the platform, including other popular Raypto Original casino games like <a href="#">Mines</a>, <a href="#">Blackjack</a>, <a href="#">Dragon Tower</a>, <a href="#">Keno</a>, <a href="#">Scarab Spin Slots</a>, <a href="#">Diamonds</a>, <a href="#">Roulette</a>, <a href="#">Video Poker</a> and many more!</>}
                        {index === 4 && <>Learn more about types of casino dice games and strategies to win with our <a href="#">guide to dice games at Raypto</a>!</>}
                        {index === 5 && <>It's important to remember to only bet within your means and stay <a href="#">Raypto Smart</a>. Use our <a href="#">monthly budget calculator</a> to help monitor your spending habits and learn more tips about betting online with our <a href="#">responsible gambling guide</a>.</>}
                    </Trans>
                </p>
            ))}

            {steps.map((step, index) => (
                <p key={index}>
                    <Trans i18nKey={`games.dice.description.steps.${index}`}>
                        {index === 3 && <>Step 4 (Optional) - If you need to make a deposit via fiat currency, you can buy crypto for Raypto via <a href="#">Moonpay</a>.</>}
                        <strong>{step}</strong>
                    </Trans>
                </p>
            ))}

        </Container>
    );
};

export default DiceDescription;

const Container = styled.div`

`;
