import React from "react";
import styled from "styled-components";
import { DATA_CONTENT } from "../../../../../assets/MockData/mockData";
import IMAGES from "../../../../../assets/images";
import GameInfoTable from "../../../../Common/GameInfoTable/GameInfoTable";
const Container = styled.div`
  color: #b1bad3;
  font-family: "Inter", sans-serif;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;

  h1, h2, h3 {
    color: #fff;
    margin-bottom: 1rem;
    font-weight: 600;
  }

  h2 { font-size: 1.5rem; margin-top: 2.5rem; }
  h3 { font-size: 1.2rem; margin-top: 1.5rem; }

  p {
    line-height: 1.6;
    margin-bottom: 1rem;
    font-size: 14px;
    color: #b1bad3;
  }

  a {
    color: #fff;
    text-decoration: none;
    font-weight: 600;
    &:hover { text-decoration: underline; }
  }

  .header-section {
    display: flex;
    gap: 30px;
    margin-bottom: 40px;
    
    @media (max-width: 768px) {
      flex-direction: column;
    }
  }

  .game-image {
    flex: 0 0 200px;
    width: 200px;
    height: 260px;
    border-radius: 12px;
    overflow: hidden;
    background: #1a2c38;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .header-content {
    flex: 1;
  }

  .tags {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .tag {
    background: #2f4553;
    color: #fff;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
  }



  .discover-more {
    margin-top: 30px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 15px;

    .game-card {
      background: #213743;
      border-radius: 8px;
      padding: 0;
      text-align: center;
      cursor: pointer;
      transition: transform 0.2s, background 0.2s;
      overflow: hidden;
      height: 100%;

      &:hover {
        transform: translateY(-5px);
        background: #2a4655;
      }

      .img-container {
        width: 100%;
        aspect-ratio: 1;
        overflow: hidden;
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      span {
        display: block;
        color: #fff;
        font-weight: 600;
        padding: 12px 8px;
        font-size: 0.9rem;
      }
    }
  }
`;

const MinesDescription = () => {
    // Extracting relevant games for "Discover More" section
    const discoverGames = DATA_CONTENT.categories
        .find(cat => cat.name === "Casino")
        ?.subcategories.find(sub => sub.name === "AK_ORIGINALS")
        ?.cards || [];

    // Filter to show only the ones mentioned if possible, or just show a selection
    // The user listed specific games, we'll try to show what we have available in mockData
    const displayGames = discoverGames.slice(0, 18);

    return (
        <Container>
            <div className="header-section">
                <div className="game-image">
                    {/* Using MinesCover from IMAGES or a placeholder if not available */}
                    <img src={IMAGES.MinesCover || "https://via.placeholder.com/200x260?text=Mines"} alt="Mines" />
                </div>
                <div className="header-content">
                    <div className="tags">
                        <span className="tag">Edge: 1.00%</span>
                        <span className="tag">Mines</span>
                        <span className="tag">Provably Fair</span>
                        <span className="tag">Stake Originals</span>
                        <span className="tag">Volatility Switch</span>
                    </div>

                    <p>
                        Join in on the Mines fever with one of our most popular and beloved games at <a href="#">Stake Casino</a>! Inspired by the classic Minesweeper, Mines will simply reveal the gems and avoid the bombs to increase your payout multiplier.
                    </p>

                    <p>
                        Mines is a grid-based gambling game of chance <a href="#">developed by Stake Originals</a>, where players navigate the grid to reveal gems while avoiding bombs! This Mines betting game is played on a 5x5 grid in which players can flip the tiles over to show either a gem or a bomb.
                    </p>

                    <p>
                        Revealing gems increases <a href="#">payout multipliers</a> and allows players to continue playing, choosing to pick additional tiles, a random tile or cash out. Revealing a bomb ends the round with the wager lost.
                    </p>

                    <p>
                        With the freedom to adjust the number of mines, autobet and cash out at any point in the game, the gambling experience offered by Mines is second to none at any <a href="#">online casino</a>!
                    </p>
                </div>
            </div>

            <h2>How to Play Mines</h2>
            <p>
                Players set their bet amount to play with during a round of Mines as well as the number of mines that exist in the field of play, ranging between 1-24. There are 25 tiles where gems and mines can be distributed.
            </p>
            <p>
                The gameplay resembles the beloved Minesweeper game, with the placement of mines and gems being random and betting mechanics included for any fiat, Bitcoin and other cryptocurrencies. This gaming experience draws in Stake players on a regular basis. The average monthly bets on Mines are 354,832,738. The average unique users reaches as high as 830,331 per month.
            </p>
            <p>
                As Mines is a game of random chance, with an element of human control in picking the tile and the ability to cash out, it is a popular option for advanced betting strategies, which is shared within the <a href="#">Stake community</a>.
            </p>
            <p>
                With a 99% <a href="#">Return to Player (RTP)</a> and a 1% <a href="#">House Edge</a>, Mines is one of the fairest gambling games online. As with all other Stake Originals, Mines is a '<a href="#">Provably Fair Game</a>' and provides one of the safest, secure and trustworthy betting experiences available online.
            </p>
            <p>
                Before you bet, you can choose between the autoplay option and the manual play option. Here you can choose to set your own bets and play each round manually, or with the auto play function. Set your bet per round, decide on the number of mines you want on the game grid, and let the fun play out before your eyes.
            </p>
            <p>
                If you want to learn more, take a look at our guide on <a href="#">how to play Mines on Stake</a>.
            </p>

            <h2>Modifying the Number of Mines</h2>
            <p>
                The number of mines set affects the multiplier paid out to players and controls the volatility of the gameplay. More mines in play lead to more opportunities for a round to end, but also lead to exciting gameplay and higher payouts.
            </p>
            <p>
                The choice of setting the number of landmines reflects the player's appetite for reward and the level of risk they are willing to take in pursuit of profit and big payouts.
            </p>
            <p>
                Once the bet amount and number of mines have been set, players can click any number of tiles during the betting round to reveal their contents. Hitting a mine will end the round. However, if a player keeps collecting gems, they can continue to play.
            </p>

            <h3>Payout or Keep Mining</h3>
            <p>
                During the phase where players have collected gems and have not tripped any mines yet, the betting interface is modified, and they are informed of the Profit on Next Tile and Total Profit in the current betting round.
            </p>
            <p>
                This helps players evaluate risk and decide what is the best course of action - cash out winnings or keep going!
            </p>

            <h3>Stake Mines Theme & Graphics</h3>
            <p>
                Mines takes place on a 5x5 game grid with a dark background. The graphics and animations are of a very high quality, making the game very popular.
            </p>
            <p>
                The <a href="#">overall theme of the game</a> obviously relies on <a href="#">mines and bombs</a>. It’s not complicated or too busy. In fact, it’s very simple, and that’s what makes it so appealing.
            </p>

            <h2>Mines Strategies & Tips</h2>
            <p>
                If you want to know the best strategies and tips for playing Mines, take a look at the smartest options below. While this game uses a <a href="#">random number generator (RNG)</a> to determine the wins, you can still adjust your betting style for the best possible outcome.
            </p>

            <h3>Low Risk Strategy</h3>
            <p>
                A low-risk strategy is the best way to learn more about this game of chance. You can start with a low number of mines on the grid and small wagers to test the waters. From there, you can slowly increase your betting options, and the multiplier percentage increase could work in your favour.
            </p>

            <h3>High Risk Strategy</h3>
            <p>
                If you prefer to bet big, then you can opt for a high-risk betting strategy. When opting to use this way of playing, you’ll have 10 or more mines on the game grid, which leaves very little room for error. Setting bigger bets using this strategy means that your game outcome can yield very impressive multipliers! But be warned, keep an eye on your budget to avoid draining it too quickly.
            </p>

            <h3>Martingale Strategy</h3>
            <p>
                The <a href="#">Martingale strategy</a> is a system that works by doubling your bet after every loss you experience. The objective behind this strategy is that eventually, when a win lands, you’ll recoup your losses because of the size of your bet. However, it can also mean playing through your budget fairly quickly if you’re on a losing streak, so proceed with caution.
            </p>

            <h2>How to Deposit Funds to Play Mines & Bet Responsibly</h2>
            <p>
                Playing at Stake Casino is easy, and you can choose from local currencies or cryptocurrencies!
            </p>
            <p>
                You can play at <a href="#">Stake.com</a> with the following local currencies: ARS, CLP, CAD, VND, INR, and TRY. If you prefer to do so, you can also view your balance in many other currencies. Find more information about our <a href="#">local currency options</a> on our community forum, and take a look at our <a href="#">local currency payment guide</a>.
            </p>
            <p>
                To play with crypto, use any of the following coins to make a deposit: BTC, ETH, USDT, EOS, Doge, LTC, SOL, TRX and more. Crypto payment systems like <a href="#">Mesh</a> are what we recommend. Find the full <a href="#">list of available cryptocurrencies</a>, our recommendations, and a guide for <a href="#">choosing the right coin for you</a> on our blog. To <a href="#">buy your chosen crypto</a>, you can use fast, easy and reliable <a href="#">crypto exchange platforms</a> such as <a href="#">Moonpay</a> and <a href="#">Swapped.com</a>.
            </p>
            <p>
                If you need help, we offer 24/7 assistance to players via our <a href="#">customer support staff</a>. They are ready to help with issues like <a href="#">depositing and withdrawing units</a>, and more. Use the <a href="#">Stake Vault</a> to securely store your funds online. You can also read our <a href="#">crypto security guide</a> to learn more about keeping your funds safe and secure.
            </p>
            <p>
                Always remember to bet within your means and <a href="#">gamble responsibly</a>. Stay in control with our <a href="#">Stake Smart guidelines</a>. Use our <a href="#">budget calculator</a> and <a href="#">betting limit guide</a> to determine how much you can afford to allocate to gambling each month.
            </p>

            {/* <h2>Discover More Stake Originals Games Online</h2>
            <p>
                Do you want to play even more titles by this trusted <a href="#">casino games provider</a>? With so many fun Stake Originals titles to learn about, we know you won’t want to miss out on the excitement. Take a look at the options below and start playing! You can also browse and play many more <a href="#">online slot games</a> on Stake or try out their <a href="#">demo versions</a> for free.
            </p>

            <div className="discover-more">
                {displayGames.map((game, index) => (
                    <div key={index} className="game-card">
                        <div className="img-container">
                            <img src={game.img} alt={game.name} />
                        </div>
                        <span>{game.name}</span>
                    </div>
                ))}
            </div> */}

            <h2>Online Casino Promotions & Stake VIP Club</h2>
            <p>
                Here at Stake, we have a huge range of <a href="#">new casino games</a> for you to explore! Before you play, take a look at our <a href="#">top casino bonuses</a> and rewarding ongoing <a href="#">promotions</a> that will keep you entertained for longer.
            </p>
            <p>
                If you’re a loyal player, don’t hesitate to grow our <a href="#">VIP Club</a>. With so many exciting and <a href="#">exclusive rewards</a>, you can make the most of <a href="#">rakeback bonuses</a>, <a href="#">reload offers</a>, and a personal <a href="#">VIP host</a> at higher levels. Take a look at our <a href="#">VIP FAQs post</a> to learn more.
            </p>

            <GameInfoTable
                title="Mines Game Information"
                columns={[
                    { key: 'label', isHeader: true },
                    { key: 'value', isHeader: false },
                ]}
                data={[
                    { label: "Game Type", value: "Minesweeper-style game"  },
                    { label: "RTP", value: "99%" },
                    { label: "House Edge", value: "1%" },
                    { label: "Volatility", value: "Adjustable via Volatility Switch" },
                    { label: "Grid Size", value: "5x5 tiles" },
                    { label: "Number of Mines", value: "1 to 24" },
                    { label: "Multiplier", value: "Climbs with each revealed gem" },
                    { label: "Cash Out", value: "Available at any time" },
                    { label: "Provably Fair", value: "Yes" },
                    { label: "Demo Mode", value: "Not available" },
                    { label: "Demo Mode", value: "Not available"                     },
                ]}
            />
        </Container>
    );
};

export default MinesDescription;
