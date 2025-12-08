import React, { useState } from "react";
import styled from "styled-components";
import { ChevronDown, ChevronRight } from "lucide-react";
import IMAGES from "../../../assets/images";

const AccordionContainer = styled.div`
  // background: linear-gradient(270.86deg, rgba(32, 19, 82, 0.65) -34.88%, rgba(47, 82, 43, 0.65) 11.84%, rgba(32, 36, 31, 0.65) 116.59%, rgba(75, 15, 117, 0.65) 158.08%);
  background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  border: 1px solid #355421;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(35px);
  border-radius: 6px;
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

  // &:hover {
  //   background: rgba(255, 255, 255, 0.05);
  // }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const GameTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  // color: #7AC753;
  color: #ffffff;
  margin: 0;
`;

const GameSubtitle = styled.span`
  font-size: 14px;
  color: #9FB87F;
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
  background: linear-gradient(90deg,#232C21 0%,#2A4127 49.52%,#2D4D2A 79.28%,#2C4434 100%);
  border: 1px solid rgba(54,88,54,0.6);
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 14px;
  color: #ffffff;
  font-weight: 600;
`;

const TrophyIcon = styled.span`
  font-size: 16px;
`;

const ArrowIcon = styled.div`
  color: #ffffff;
  transition: transform 0.3s;
  transform: ${(props) => (props.$isOpen ? "rotate(0deg)" : "rotate(0deg)")};
`;

const AccordionContent = styled.div`
  max-height: ${(props) => (props.$isOpen ? "" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 8px;
  padding: 10px 20px 10px;
  // border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(22, 21, 23, 0.5);
  border-radius: 6px;
  @media screen and (max-width: 768px) {
    overflow-x: auto;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const Tab = styled.button`
  background: ${(props) => (props.$active ? "linear-gradient(180deg, #3b9b00 3.17%, #9ef837 100%) !important" : "transparent")};
  border: none;
  border-radius: 6px;
  box-shadow:${(props) => (props.$active ? "0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #c9ffb1, inset 0px -4px 0px #48ae25 !important" : "none")};
  padding: 8px 20px;
  color: ${(props) => (props.$active ? "#ffffff" : "#7ac753")};
  font-size: 16px;
  text-transform: uppercase;
  font-weight: 700;
  cursor: pointer;
  text-shadow:0px 0px 10px rgba(0,0,0,0.5);
  transition: all 0.2s;
  max-height: 36px;
  line-height: 1;
  white-space: nowrap;

  &:hover {
    background: rgba(255, 255, 255, 0.02);
    // color: #ffffff;
  }
    @media screen and (max-width: 768px) {
      font-size: 12px;
    }
`;

const TableContainer = styled.div`
  padding: 0 20px 20px;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-spacing: 0px 4px;
  border-collapse: separate;
`;

const TableHeader = styled.thead`
  tr {
    // border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 6px;
    background: #243229 !important;
  }

  th {
    padding: 12px;
    text-align: left;
    font-size: 13px;
    font-weight: 500; 
    text-transform: uppercase;
    font-size: 15px !important;
    color: #7ac753;
    &:last-child {
      text-align: right;
      padding: 12px;
    }

    @media screen and (max-width: 768px) {
      font-size: 12px;
      white-space: nowrap;
    }
    
  }
`;

const TableBody = styled.tbody`
  tr {
    transition: background 0.2s;
    background: rgba(22, 21, 23, 0.5);
    border-radius: 6px;

    &:hover {
      // background: rgba(255, 255, 255, 0.03);
    }
  }

  td {
    padding: 4px 12px;
    min-height: 28px;
    font-variant-numeric: tabular-nums;
    color: #97B588;
    &:first-child {
      border-radius: 6px 0 0 6px;
    }
    &:last-child {
      border-radius: 0 6px 6px 0px;
    }
  }
`;

const RankBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: ${(props) => {
    if (props.$rank === 1) return "rgba(122, 199, 83, 0.5)";
    if (props.$rank === 2) return "rgba(122, 199, 83, 0.5)";
    if (props.$rank === 3) return "rgba(122, 199, 83, 0.5)";
    return "rgba(122, 199, 83, 0.5)";
  }};
  border-radius: 6px;
  font-weight: 600;
  color: ${(props) => (props.$rank <= 3 ? "#ffffff" : "#ffffff")};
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
  justify-content: flex-end;
`;

const CurrencyIcon = styled.img`
  width: 16px;
  height: 16px;
  object-fit: contain;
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
  // background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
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
  padding: 4px 10px;
  font-size: 12px;
  color: #b1bad3;
  background: rgba(22, 21, 23, 0.5);
  border-radius: 6px;
  font-style: normal;
  font-weight: 400;
  font-size: 15px;
  line-height: 18px;
  display: flex;
  align-items: center;
  text-align: center;
  color: #97B588;
`;

const DescriptionText = styled.p`
  color: #97B588;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  margin: 8px 0;
`;

const GameStatsAccordion = ({
  gameName = "Game",
  gameSubtitle = "Originals",
  maxWin = "9,900.00x",
  maxWinUser = "Viplove156",
  gameIcon = "🎮",
  tabs = ["Big Wins", "Lucky Wins", "Challenges", "Description"],
  data = {},
  description = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(tabs[0]);

  // Array of available currency icons
  const currencyIcons = [
    IMAGES.bitcoincurrency,
    IMAGES.bnbcurrency,
    IMAGES.dogecurrency,
    IMAGES.ethcurrency,
    IMAGES.solcurrency,
    IMAGES.trxcurrency,
  ];

  // Function to get a random currency icon
  const getRandomCurrencyIcon = () => {
    return currencyIcons[Math.floor(Math.random() * currencyIcons.length)];
  };

  const renderTableData = () => {
    const currentData = data[activeTab] || [];

    if (currentData.length === 0) {
      return (
        <tr>
          <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "#9FB87F" }}>
            No data available
          </td>
        </tr>
      );
    }

    return currentData.map((row, index) => (
      <tr key={index}>
        <td>
          <div className="table-headcell-left">
            <RankBadge $rank={row.rank}>{row.rank}</RankBadge>
          </div>
        </td>
        <td>
          <div className="table-headcell-left">
            <UserCell>
              {row.user}
            </UserCell>
          </div>
        </td>
        <td>
          <div className="table-headcell-left">
            {row.date}
          </div>
        </td>
        <td>
          <div className="table-headcell-right">
            <AmountWithIcon>
              <CurrencyIcon src={getRandomCurrencyIcon()} alt="currency" />
              ${row.bet}
            </AmountWithIcon>
          </div>
        </td>
        <td>
          <div className="table-headcell-right">{row.multiplier}</div>
        </td>
        <td>
          <div className="table-headcell-right">
            <AmountWithIcon>
              <CurrencyIcon src={getRandomCurrencyIcon()} alt="currency" />
              ${row.payout}
            </AmountWithIcon>
          </div>
        </td>
      </tr>
    ));
  };

  const renderContent = () => {
    if (activeTab === "Description") {
      // Check if description is a React component (function)
      if (typeof description === 'function') {
        const DescriptionComponent = description;
        return <DescriptionComponent />;
      }

      // Fallback for object-based description (legacy support)
      return (
        <DescriptionContainer>
          <DescriptionHeader>
            <div className="game game-preview">
              <img src={gameIcon} className="image-card" />
            </div>
            <GameInfo>
              <GameTags>
                {description.tags?.map((tag, index) => (
                  <Tag key={index}>{tag}</Tag>
                ))}
              </GameTags>
              {description.title && <h2 className="text-2xl text-[#7AC753] uppercase font-bold mb-2">{description.title}</h2>}
              {description.paragraphs?.map((paragraph, index) => (
                <DescriptionText key={index}>{paragraph}</DescriptionText>
              ))}
            </GameInfo>
          </DescriptionHeader>
        </DescriptionContainer>
      );
    }

    return (
      <TableContainer className="table-bx">
        <Table>
          <TableHeader>
            <tr>
              <th>
                <div className="table-headcell-left">
                  Rank
                </div>
              </th>
              <th>
                <div className="table-headcell-left">
                  User
                </div>
              </th>
              <th>
                <div className="table-headcell-left">
                  Date
                </div>
              </th>
              <th>
                <div className="table-headcell-right">
                  Bet Amount
                </div>
              </th>
              <th>
                <div className="table-headcell-right">
                  Multiplier
                </div>
              </th>
              <th>
                <div className="table-headcell-right">
                  Payout
                </div>
              </th>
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
        <HeaderLeft className="raypto-originals">
          <GameTitle className="flex gap-2 items-center">
            <div className="logo-section">
              <img src={IMAGES.fullLogo} alt="logo" />
            </div>
            {/* {gameName} */}
            <GameSubtitle>{gameSubtitle}</GameSubtitle>
          </GameTitle>
          <StarIcon>
            <img src={IMAGES.Star_Outline} alt="star" />
          </StarIcon>
        </HeaderLeft>
        <HeaderRight>
          {/* <MaxWinBadge>
                        <TrophyIcon>🏆</TrophyIcon>
                        {maxWin} {maxWinUser}
                    </MaxWinBadge> */}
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
