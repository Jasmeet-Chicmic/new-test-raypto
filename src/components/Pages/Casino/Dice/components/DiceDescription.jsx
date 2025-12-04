import React from "react";
import styled from "styled-components";
import IMAGES from "../../../../../assets/images";
import GameInfoTable from "../../../../Common/GameInfoTable/GameInfoTable";

const DiceDescription = () => {
    return (
        <Container className="games-description">
            <div className="header-section">
                <div className="game-image">
                    <img src={IMAGES.DiceCover || "https://via.placeholder.com/200x260?text=Dice"} alt="Dice" />
                </div>
                <div className="header-content">
                    <div className="tags">
                        <span className="tag">Edge: 1.00%</span>
                        <span className="tag">Dice</span>
                        <span className="tag">Provably Fair</span>
                        <span className="tag">Raypto Originals</span>
                    </div>

                    <p>
                        Dice is a Raypto Original casino game and is a simple game of chance with easy-to-understand betting mechanics for players to bet Bitcoin and other supported cryptocurrencies on the <a href="#">Raypto casino</a>.
                    </p>

                    <p>
                        Take your gambling further with our highly customisable settings for both single play and auto-betting.
                    </p>

                    <p>
                        With so many different configurations available, you can be assured that Dice caters for any type of crypto casino player!
                    </p>

                    <p>
                        Unlike other <a href="#">dice games</a> such as Craps or Sic Bo, Dice on Raypto.com is a virtual throw of a 100-sided dice and is very easy to pick up.
                    </p>

                    <p>
                        With betting games like dice online, the concept is simple and the possibilities are endless with a variety of betting options available to players to help manage their bankroll and implement dice betting strategies to their gameplay.
                    </p>

                    <p>
                        Similar to other Raypto Original games such as <a href="#">Plinko</a>, <a href="#">HiLo</a>, <a href="#">Crash</a>, <a href="#">Wheel</a> and <a href="#">Limbo</a>, players can control how volatile betting volatility and payouts are as well as auto betting options to manage adjustments based on profit and loss. Every Raypto Original game is provably fair, ensuring that our most popular game is Dice is a fun and fair online gambling experience with a 99% Return to Player (RTP) and only a 1% House Edge!
                    </p>
                </div>
            </div>

            <h2>Guide to Betting Dice Online on Raypto.com</h2>
            <p>
                Dice is a foundational game on the <a href="#">Raypto online casino</a> betting platform since 2017. With a virtual 100-side dice to roll, players can set the Roll Over/Roll Under amount which acts as a target for players to hit and win a round - controlling the Multiplier and Win Chance during a virtual roll of the dice in a betting round.
            </p>
            <p>
                As the name implies, if players are in Roll Over mode, the aim is for the dice to hit the value higher than the Roll Over amount. For Roll Under it is vice versa - the game aims to roll a winning number lower than the Roll Under amount.
            </p>
            <p>
                Players can see their expected profit on a winning Dice roll with the game interface based on their betting amount (Default: BTC) and how high the multiplier applies on a win based on the volatility set by the Roll Over/Roll Under target.
            </p>
            <p>
                Setting the Roll Over amount higher increases the multiplier and payout on big wins, but also decreases the odds of winning a betting round, with the amount set to 50.50 for a clean 2x multiplier by default. Roll Over and Roll Under can be toggled at any time before betting.
            </p>

            <h3>Example Multiplier, Roll Under/Roll Over Amount and Win Chance</h3>
            <GameInfoTable
                title=""
                columns={[
                    { key: 'multiplier', isHeader: true },
                    { key: 'rollOver', isHeader: true },
                    { key: 'winChance', isHeader: true },
                ]}
                data={[
                    { multiplier: "Multiplier", rollOver: "Roll Over", winChance: "Win Chance" },
                    { multiplier: "1.0102x", rollOver: "2", winChance: "98%" },
                    { multiplier: "1.2375x", rollOver: "20", winChance: "80%" },
                    { multiplier: "1.5231x", rollOver: "35", winChance: "65%" },
                    { multiplier: "2x", rollOver: "50.50", winChance: "49.5%" },
                    { multiplier: "2.8286x", rollOver: "65", winChance: "35%" },
                    { multiplier: "4.95x", rollOver: "80", winChance: "20%" },
                    { multiplier: "49.5x", rollOver: "98", winChance: "2%" },
                ]}
            />

            <h2>Autobetting Options for Dice</h2>
            <p>
                With simple casino games like Dice that feature gameplay based on pure Random Number Generators (RNG) and are completely chance-based, bankroll management is key for players to hit big profit during the game.
            </p>
            <p>
                Autobetting is an option to allow players to bet automatically based on simple rules and adjust the amount bet based on if the player is up or down, as well as stop mechanisms based on hitting win or loss amounts.
            </p>
            <p>These autobetting mechanisms for Dice are:</p>

            <h3>Betting Amount</h3>
            <p>The initial bet amount to be placed during a betting round</p>

            <h3>Number of Bets</h3>
            <p>The number of betting rounds the player will allow autobetting to run for.</p>

            <h3>On Win Bet Adjustment</h3>
            <p>In the event of winning a bet, adjust the betting amount by a percentage (%)</p>

            <h3>On Loss Bet Adjustment</h3>
            <p>In the event of losing a bet, adjust the betting amount by a percentage (%)</p>

            <h3>Stop on Profit</h3>
            <p>After winning a certain amount, stop autobetting and end the betting rounds with a set profit target.</p>

            <h3>Stop on Loss</h3>
            <p>After losing a certain amount, stop autobetting and save bankroll from exceeding the target loss amount.</p>

            <p>
                Autobetting is critical for experienced players of Dice on the Raypto casino to manage their bankroll when placing bets in volume to try to profit on aggregate.
            </p>

            <h2>Dice Betting Strategies in Action</h2>
            <p>
                Dice, as one of the most established games on the Raypto casino, has a variety of betting strategies developed throughout the years by the Raypto community. These betting strategies have been integrated with the game itself under the 'Advanced' tab, next to Autobetting.
            </p>
            <p>
                These advanced betting strategies are strongly recommended for experienced dice players. Players can even create their own strategies in the advanced tab or use some of the present strategies available within the game interface.
            </p>
            <p>Some of these available Dice game betting strategies are:</p>

            <h3>Martingale</h3>
            <p>
                A betting and trading strategy with its roots in the 18th century, this strategy provides two advanced conditions. For every loss, increase the bet by 100%. For every win, reset the bet amount. For a game with 99% RTP, this system is designed to make up losses with big wins and is suitable for players with large bankrolls.
            </p>

            <h3>Delayed Martingale</h3>
            <p>
                A modification of the traditional Martingale strategy, this method increases bet amount by 100% on every loss after a streak of 3 losses or more - resetting the bet amount on a win. This model is 3 conditions and is more of a stable gambling <a href="#">experience</a>.
            </p>

            <h3>Paroli</h3>
            <p>
                Designed to minimise losses and take advantage of winning streaks, this strategy resets the bet amount for every loss and increases for every win. After three consecutive wins, the bet amount is reset.
            </p>

            <h3>D'Alembert</h3>
            <p>
                This system is also known as Montant et démontant, or a 'Pyramid System'. Designed to add to the bet size on every win and subtract for every loss.
            </p>

            <p>
                The advanced tab allows players to set 'Conditions' to adjust bet amount based on certain scenarios, such as first win, a streak of wins, streak greater than x wins/losses etc. Most strategies are simply based on modifying the bet amount but with a game of Dice, other options are available such as adjusting the win chance, switching Roll Under/Roll Over, Resetting, and even stopping the autobet. The advanced autobetting has up to 3 conditions players can set and you can share some of your favourite strategies with <a href="#">Raypto's community</a> on Dice!
            </p>

            <h2>How to Deposit Crypto for Dice on Raypto.com</h2>
            <p>
                Playing Dice for <a href="#">Bitcoin</a> or <a href="#">other available cryptocurrencies</a> or any casino game on the Raypto casino is simple to do. To deposit funds to your Raypto.com account to play Dice or other crypto casino games available on our platform, please follow the steps listed below:
            </p>

            <p>
                <strong>Step 1</strong> - Retrieve your deposit address, located in Wallet &gt; Deposit.
            </p>

            <p>
                <strong>Step 2</strong> - Choose the method which suits your needs. We offer many supported currencies including Bitcoin (BTC), Ethereum (ETH), Dogecoin (Doge), Litecoin (LTC) and more.
            </p>

            <p>
                <strong>Step 3</strong> - Use your deposit address as the 'Send to' location for your crypto wallet or exchange.
            </p>

            <p>
                <strong>Step 4 (Optional)</strong> - If you need to make a deposit via fiat currency, you can buy crypto for Raypto via <a href="#">Moonpay</a>.
            </p>

            <p>
                Raypto provides live support and assistance from our customer support staff - whether it has to do with account deposits or accessing your favourite casino games, we will help you out!
            </p>

            <p>
                Moonpay has <a href="#">many supported payment options</a> including Visa, MasterCard, Apple Pay, Google Pay and more to deposit cryptocurrency for online casino games and more. For a full list of supported payment options in your market, please refer to the Moonpay documentation.
            </p>

            <p>
                Crypto such as Bitcoin (BTC), Ethereum (ETH) and more can be bet on the Dice casino game on Raypto as well as other casino games on the platform, including other popular Raypto Original casino games like <a href="#">Mines</a>, <a href="#">Blackjack</a>, <a href="#">Dragon Tower</a>, <a href="#">Keno</a>, <a href="#">Scarab Spin Slots</a>, <a href="#">Diamonds</a>, <a href="#">Roulette</a>, <a href="#">Video Poker</a> and many more!
            </p>

            <p>
                Learn more about types of casino dice games and strategies to win with our <a href="#">guide to dice games at Raypto</a>!
            </p>

            <p>
                It's important to remember to only bet within your means and stay <a href="#">Raypto Smart</a>. Use our <a href="#">monthly budget calculator</a> to help monitor your spending habits and learn more tips about betting online with our <a href="#">responsible gambling guide</a>.
            </p>

        </Container>
    );
};

export default DiceDescription;

const Container = styled.div`
  font-family: "Inter", sans-serif;
  color: #97B588;
  line-height: 1.6;
  padding: 0;

  .header-section {
    display: flex;
    gap: 24px;
    margin-bottom: 32px;
    align-items: flex-start;

    @media (max-width: 768px) {
      flex-direction: column;
    }
  }

  .game-image {
    flex-shrink: 0;
    
    img {
      width: 200px;
      height: 260px;
      border-radius: 8px;
      object-fit: cover;
    }

    @media (max-width: 768px) {
      width: 100%;
      
      img {
        width: 100%;
        height: auto;
      }
    }
  }

  .header-content {
    flex: 1;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 16px;
  }

  .tag {
    background: rgba(122, 199, 83, 0.1);
    color: #7ac753;
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 13px;
    font-weight: 500;
    border: 1px solid rgba(122, 199, 83, 0.2);
  }

  h2 {
    color: #fff;
    margin-bottom: 1rem;
    margin-top: 2.5rem;
    font-weight: 600;
    font-size: 1.5rem;
  }

  h3 {
    color: #fff;
    margin-bottom: 0.75rem;
    margin-top: 1.5rem;
    font-weight: 600;
    font-size: 1.2rem;
  }

  p {
    margin-bottom: 1rem;
    font-size: 15px;
    color: #97B588;
  }

  a {
    color: #7ac753;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: #8fd965;
      text-decoration: underline;
    }
  }

  ul, ol {
    margin-bottom: 1rem;
    padding-left: 1.5rem;
    color: #97B588;
  }

  li {
    margin-bottom: 0.5rem;
  }

  strong {
    color: #fff;
    font-weight: 600;
  }
`;
