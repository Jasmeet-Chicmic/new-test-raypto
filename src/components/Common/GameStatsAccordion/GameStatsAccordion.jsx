import React, { useState } from "react";
import styled from "styled-components";
import { ChevronDown, ChevronRight } from "lucide-react";

const AccordionContainer = styled.div`
  background: linear-gradient(180deg, #1a2c38 0%, #0f212e 100%);
  border-radius: 8px;
  margin: 20px 0;
  overflow: hidden;
`;

const AccordionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const GameTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  margin: 0;
`;

const GameSubtitle = styled.span`
  font-size: 14px;
  color: #b1bad3;
  margin-left: 8px;
`;

const StarIcon = styled.span`
  color: #ffd700;
  font-size: 18px;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const MaxWinBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 193, 7, 0.1);
  border: 1px solid rgba(255, 193, 7, 0.3);
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 14px;
  color: #ffc107;
  font-weight: 600;
`;

const TrophyIcon = styled.span`
  font-size: 16px;
`;

const ArrowIcon = styled.div`
  color: #b1bad3;
  transition: transform 0.3s;
  transform: ${(props) => (props.$isOpen ? "rotate(0deg)" : "rotate(0deg)")};
`;

const AccordionContent = styled.div`
  max-height: ${(props) => (props.$isOpen ? "800px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 8px;
  padding: 0 20px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const Tab = styled.button`
  background: ${(props) => (props.$active ? "rgba(255, 255, 255, 0.1)" : "transparent")};
  border: none;
  border-radius: 6px;
  padding: 10px 20px;
  color: ${(props) => (props.$active ? "#ffffff" : "#b1bad3")};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
  }
`;

const TableContainer = styled.div`
  padding: 20px;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.thead`
  tr {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  th {
    padding: 12px;
    text-align: left;
    font-size: 13px;
    font-weight: 500;
    color: #b1bad3;
    text-transform: capitalize;
  }
`;

const TableBody = styled.tbody`
  tr {
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    transition: background 0.2s;

    &:hover {
      background: rgba(255, 255, 255, 0.03);
    }
  }

  td {
    padding: 16px 12px;
    font-size: 14px;
    color: #ffffff;
  }
`;

const RankBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: ${(props) => {
        if (props.$rank === 1) return "linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)";
        if (props.$rank === 2) return "linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 100%)";
        if (props.$rank === 3) return "linear-gradient(135deg, #cd7f32 0%, #e8a87c 100%)";
        return "rgba(255, 255, 255, 0.1)";
    }};
  border-radius: 6px;
  font-weight: 600;
  color: ${(props) => (props.$rank <= 3 ? "#000000" : "#ffffff")};
  font-size: 14px;
`;

const UserCell = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const HiddenIcon = styled.span`
  color: #b1bad3;
  font-size: 16px;
`;

const AmountWithIcon = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const CurrencyIcon = styled.span`
  color: #7ac753;
  font-size: 16px;
`;

const DescriptionContainer = styled.div`
  padding: 20px;
`;

const DescriptionHeader = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
`;

const GameIcon = styled.div`
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: #ffffff;
  flex-shrink: 0;
`;

const GameInfo = styled.div`
  flex: 1;
`;

const GameTags = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
`;

const Tag = styled.span`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  padding: 4px 10px;
  font-size: 12px;
  color: #b1bad3;
`;

const DescriptionText = styled.p`
  color: #e5e7eb;
  font-size: 14px;
  line-height: 1.6;
  margin: 8px 0;
`;

const GameStatsAccordion = ({
    gameName = "Game",
    gameSubtitle = "Raypto Originals",
    maxWin = "9,900.00x",
    maxWinUser = "Viplove156",
    gameIcon = "🎮",
    tabs = ["Big Wins", "Lucky Wins", "Challenges", "Description"],
    data = {},
    description = {},
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(tabs[0]);

    const renderTableData = () => {
        const currentData = data[activeTab] || [];

        if (currentData.length === 0) {
            return (
                <tr>
                    <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "#b1bad3" }}>
                        No data available
                    </td>
                </tr>
            );
        }

        return currentData.map((row, index) => (
            <tr key={index}>
                <td>
                    <RankBadge $rank={row.rank}>{row.rank}</RankBadge>
                </td>
                <td>
                    <UserCell>
                        <HiddenIcon>👤</HiddenIcon>
                        {row.user}
                    </UserCell>
                </td>
                <td style={{ color: "#b1bad3" }}>{row.date}</td>
                <td>
                    <AmountWithIcon>
                        {row.bet}
                        <CurrencyIcon>₮</CurrencyIcon>
                    </AmountWithIcon>
                </td>
                <td>{row.multiplier}</td>
                <td>
                    <AmountWithIcon>
                        {row.payout}
                        <CurrencyIcon>₮</CurrencyIcon>
                    </AmountWithIcon>
                </td>
            </tr>
        ));
    };

    const renderContent = () => {
        if (activeTab === "Description") {
            return (
                <DescriptionContainer>
                    <DescriptionHeader>
                        <GameIcon>{gameIcon}</GameIcon>
                        <GameInfo>
                            <GameTags>
                                {description.tags?.map((tag, index) => (
                                    <Tag key={index}>{tag}</Tag>
                                ))}
                            </GameTags>
                            {description.paragraphs?.map((paragraph, index) => (
                                <DescriptionText key={index}>{paragraph}</DescriptionText>
                            ))}
                        </GameInfo>
                    </DescriptionHeader>
                </DescriptionContainer>
            );
        }

        return (
            <TableContainer>
                <Table>
                    <TableHeader>
                        <tr>
                            <th>Rank</th>
                            <th>User</th>
                            <th>Date</th>
                            <th>Bet</th>
                            <th>Multiplier</th>
                            <th>Payout</th>
                        </tr>
                    </TableHeader>
                    <TableBody>{renderTableData()}</TableBody>
                </Table>
            </TableContainer>
        );
    };

    return (
        <AccordionContainer>
            <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
                <HeaderLeft>
                    <GameTitle>
                        {gameName}
                        <GameSubtitle>{gameSubtitle}</GameSubtitle>
                    </GameTitle>
                    <StarIcon>⭐</StarIcon>
                </HeaderLeft>
                <HeaderRight>
                    <MaxWinBadge>
                        <TrophyIcon>🏆</TrophyIcon>
                        {maxWin} {maxWinUser}
                    </MaxWinBadge>
                    <ArrowIcon $isOpen={isOpen}>
                        {isOpen ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                    </ArrowIcon>
                </HeaderRight>
            </AccordionHeader>

            <AccordionContent $isOpen={isOpen}>
                <TabsContainer>
                    {tabs.map((tab) => (
                        <Tab key={tab} $active={activeTab === tab} onClick={() => setActiveTab(tab)}>
                            {tab}
                        </Tab>
                    ))}
                </TabsContainer>
                {renderContent()}
            </AccordionContent>
        </AccordionContainer>
    );
};

export default GameStatsAccordion;
