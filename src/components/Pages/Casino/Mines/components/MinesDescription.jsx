import React from "react";
import styled from "styled-components";
import { DATA_CONTENT } from "../../../../../assets/MockData/mockData";
import IMAGES from "../../../../../assets/images";
import GameInfoTable from "../../../../Common/GameInfoTable/GameInfoTable";
import { useTranslation, Trans } from "react-i18next";


const MinesDescription = () => {
    const { t } = useTranslation();
    const discoverGames = DATA_CONTENT.categories
        .find(cat => cat.name === "Casino")
        ?.subcategories.find(sub => sub.name === "AK_ORIGINALS")
        ?.cards || [];

    const displayGames = discoverGames.slice(0, 18);

    const description = t("games.mines.description", { returnObjects: true });
    const tags = description.tags || [];
    const paragraphs = description.paragraphs || [];
    const howToPlayParagraphs = description.howToPlayParagraphs || [];
    const promotionsParagraphs = description.promotionsParagraphs || [];
    const tableRows = description.table?.rows || [];

    return (
        <>
            <Container className="games-description !p-8">
                <div className="header-section">
                    <div className="game-image">
                        <img loading="lazy" src={IMAGES.MinesCover || "https://via.placeholder.com/200x260?text=Mines"} alt="Mines" />
                    </div>
                    <div className="header-content">
                        <div className="tags">
                            {tags.map((tag, index) => (
                                <span key={index} className="tag">{tag}</span>
                            ))}
                        </div>


                        {paragraphs.map((_, index) => (
                            <p key={index}>
                                <Trans i18nKey={`games.mines.description.paragraphs.${index}`}>
                                    {/* Default content with links as placeholders for Trans */}
                                    {index === 0 && <>Join in on the Mines fever with one of our most popular and beloved games at <a href="#">Raypto Casino</a>! Inspired by the classic Minesweeper, Mines will simply reveal the gems and avoid the bombs to increase your payout multiplier.</>}
                                    {index === 1 && <>Mines is a grid-based gambling game of chance <a href="#">developed by Raypto Originals</a>, where players navigate the grid to reveal gems while avoiding bombs! This Mines betting game is played on a 5x5 grid in which players can flip the tiles over to show either a gem or a bomb.</>}
                                    {index === 2 && <>Revealing gems increases <a href="#">payout multipliers</a> and allows players to continue playing, choosing to pick additional tiles, a random tile or cash out. Revealing a bomb ends the round with the wager lost.</>}
                                    {index === 3 && <>With the freedom to adjust the number of mines, autobet and cash out at any point in the game, the gambling experience offered by Mines is second to none at any <a href="#">online casino</a>!</>}
                                </Trans>
                            </p>
                        ))}
                    </div>
                </div>

                <h2>{description.howToPlayTitle}</h2>
                {howToPlayParagraphs.map((_, index) => (
                    <p key={index}>
                        <Trans i18nKey={`games.mines.description.howToPlayParagraphs.${index}`}>
                            {index === 0 && <>Players set their bet amount to play with during a round of Mines as well as the number of mines that exist in the field of play, ranging between 1-24. There are 25 tiles where gems and mines can be distributed.</>}
                            {index === 1 && <>The gameplay resembles the beloved Minesweeper game, with the placement of mines and gems being random and betting mechanics included for any fiat, Bitcoin and other cryptocurrencies. This gaming experience draws in Raypto players on a regular basis. The average monthly bets on Mines are 354,832,738. The average unique users reaches as high as 830,331 per month.</>}
                            {index === 2 && <>As Mines is a game of random chance, with an element of human control in picking the tile and the ability to cash out, it is a popular option for advanced betting strategies, which is shared within the <a href="#">Raypto community</a>.</>}
                            {index === 3 && <>With a 99% <a href="#">Return to Player (RTP)</a> and a 1% <a href="#">House Edge</a>, Mines is one of the fairest gambling games online. As with all other Raypto Originals, Mines is a '<a href="#">Provably Fair Game</a>' and provides one of the safest, secure and trustworthy betting experiences available online.</>}
                            {index === 4 && <>Before you bet, you can choose between the autoplay option and the manual play option. Here you can choose to set your own bets and play each round manually, or with the auto play function. Set your bet per round, decide on the number of mines you want on the game grid, and let the fun play out before your eyes.</>}
                            {index === 5 && <>If you want to learn more, take a look at our guide on <a href="#">how to play Mines on Raypto</a>.</>}
                        </Trans>
                    </p>
                ))}

                <h2>{description.modifyingMinesTitle}</h2>
                <p>{description.modifyingMinesText}</p>

                <h3>{description.payoutTitle}</h3>
                <p>{description.payoutText}</p>

                <h3>{description.graphicsTitle}</h3>
                <p>{description.graphicsText}</p>

                <h2>{description.strategiesTitle}</h2>
                <p>{description.strategiesText}</p>

                <h3>{description.lowRiskTitle}</h3>
                <p>{description.lowRiskText}</p>

                <h3>{description.highRiskTitle}</h3>
                <p>{description.highRiskText}</p>

                <h3>{description.martingaleTitle}</h3>
                <p>
                    <Trans i18nKey="games.mines.description.martingaleText">
                        The <a href="#">Martingale strategy</a> doubles your bet after every loss.
                    </Trans>
                </p>

                <h2>{description.depositTitle}</h2>
                <p>{description.depositText}</p>

                <h2>{description.promotionsTitle}</h2>
                {promotionsParagraphs.map((_, index) => (
                    <p key={index}>
                        <Trans i18nKey={`games.mines.description.promotionsParagraphs.${index}`}>
                            {index === 0 && <>Here at Raypto, we have a huge range of <a href="#">new casino games</a> and ongoing <a href="#">promotions</a>.</>}
                            {index === 1 && <>Loyal players can join our <a href="#">VIP Club</a> for <a href="#">exclusive rewards</a>, rakeback, reload offers, and more.</>}
                        </Trans>
                    </p>
                ))}

                <div className="game-info-table-outer">
                    <GameInfoTable
                        className="game-info-table"
                        title={description.table?.title}
                        columns={[
                            { key: 'label', isHeader: true },
                            { key: 'value', isHeader: false },
                        ]}
                        data={tableRows}
                    />
                </div>
            </Container>
        </>
    );
};

export default MinesDescription;

const Container = styled.div`
  
`;

