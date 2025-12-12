import React from "react";
import styled from "styled-components";
import { DATA_CONTENT } from "../../../../../assets/MockData/mockData";
import IMAGES from "../../../../../assets/images";
import GameInfoTable from "../../../../Common/GameInfoTable/GameInfoTable";


const MinesDescription = () => {
    const discoverGames = DATA_CONTENT.categories
        .find(cat => cat.name === "Casino")
        ?.subcategories.find(sub => sub.name === "AK_ORIGINALS")
        ?.cards || [];

    const displayGames = discoverGames.slice(0, 18);

    return (
        <>
        <div className="bg-[linear-gradient(270.03deg,rgba(17,95,0,0.15)_-154.88%,rgba(129,129,129,0.15)_-10.36%,rgba(64,150,45,0.15)_155.58%)] border border-[#355421]
shadow-[0px_4px_15px_rgba(0,0,0,0.25)] backdrop-blur-[35px] rounded-[6px]">
            <Container className="games-description !p-8">
                <div className="header-section">
                    <div className="game-image">
                        <img src={IMAGES.MinesCover || "https://via.placeholder.com/200x260?text=Mines"} alt="Mines" />
                    </div>
                    <div className="header-content">
                        <div className="tags">
                            <span className="tag">Edge: 1.00%</span>
                            <span className="tag">Mines</span>
                            <span className="tag">Provably Fair</span>
                            <span className="tag">Raypto Originals</span>
                            <span className="tag">Volatility Switch</span>
                        </div>

                        <p>
                            Join in on the Mines fever with one of our most popular and beloved games at <a href="#">Raypto Casino</a>! Inspired by the classic Minesweeper, Mines will simply reveal the gems and avoid the bombs to increase your payout multiplier.
                        </p>

                        <p>
                            Mines is a grid-based gambling game of chance <a href="#">developed by Raypto Originals</a>, where players navigate the grid to reveal gems while avoiding bombs! This Mines betting game is played on a 5x5 grid in which players can flip the tiles over to show either a gem or a bomb.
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
                    The gameplay resembles the beloved Minesweeper game, with the placement of mines and gems being random and betting mechanics included for any fiat, Bitcoin and other cryptocurrencies. This gaming experience draws in Raypto players on a regular basis. The average monthly bets on Mines are 354,832,738. The average unique users reaches as high as 830,331 per month.
                </p>
                <p>
                    As Mines is a game of random chance, with an element of human control in picking the tile and the ability to cash out, it is a popular option for advanced betting strategies, which is shared within the <a href="#">Raypto community</a>.
                </p>
                <p>
                    With a 99% <a href="#">Return to Player (RTP)</a> and a 1% <a href="#">House Edge</a>, Mines is one of the fairest gambling games online. As with all other Raypto Originals, Mines is a '<a href="#">Provably Fair Game</a>' and provides one of the safest, secure and trustworthy betting experiences available online.
                </p>

                <p>
                    Before you bet, you can choose between the autoplay option and the manual play option. Here you can choose to set your own bets and play each round manually, or with the auto play function. Set your bet per round, decide on the number of mines you want on the game grid, and let the fun play out before your eyes.
                </p>

                <p>
                    If you want to learn more, take a look at our guide on <a href="#">how to play Mines on Raypto</a>.
                </p>

                <h2>Modifying the Number of Mines</h2>
                <p>The number of mines set affects the multiplier paid out to players and controls the volatility of the gameplay.</p>

                <h3>Payout or Keep Mining</h3>
                <p>This helps players evaluate risk and decide what is the best course of action - cash out winnings or keep going!</p>

                <h3>Raypto Mines Theme & Graphics</h3>
                <p>Mines takes place on a 5x5 game grid with a dark background, offering high-quality graphics and animations.</p>

                <h2>Mines Strategies & Tips</h2>
                <p>If you want to know the best strategies and tips for playing Mines, check out the suggestions below.</p>

                <h3>Low Risk Strategy</h3>
                <p>A low-risk strategy is the best way to learn the game of chance.</p>

                <h3>High Risk Strategy</h3>
                <p>For big bettors, a high-risk strategy can yield impressive multipliers.</p>

                <h3>Martingale Strategy</h3>
                <p>The <a href="#">Martingale strategy</a> doubles your bet after every loss.</p>

                <h2>How to Deposit Funds to Play Mines & Bet Responsibly</h2>
                <p>Playing at Raypto Casino is easy, with multiple fiat and cryptocurrency options.</p>

                <h2>Online Casino Promotions & Raypto VIP Club</h2>
                <p>
                    Here at Raypto, we have a huge range of <a href="#">new casino games</a> and ongoing <a href="#">promotions</a>.
                </p>
                <p>
                    Loyal players can join our <a href="#">VIP Club</a> for <a href="#">exclusive rewards</a>, rakeback, reload offers, and more.
                </p>

                <div className="game-info-table-outer">
                    <GameInfoTable
                        className="game-info-table"
                        title="Mines Game Information"
                        columns={[
                            { key: 'label', isHeader: true },
                            { key: 'value', isHeader: false },
                        ]}
                        data={[
                            { label: "Game Type", value: "Minesweeper-style game" },
                            { label: "RTP", value: "99%" },
                            { label: "House Edge", value: "1%" },
                            { label: "Volatility", value: "Adjustable via Volatility Switch" },
                            { label: "Grid Size", value: "5x5 tiles" },
                            { label: "Number of Mines", value: "1 to 24" },
                            { label: "Multiplier", value: "Climbs with each revealed gem" },
                            { label: "Cash Out", value: "Available at any time" },
                            { label: "Provably Fair", value: "Yes" },
                            { label: "Demo Mode", value: "Not available" },
                        ]}
                    />
                </div>
            </Container>
        </div>
        </>
    );
};

export default MinesDescription;

const Container = styled.div`
  
`;

