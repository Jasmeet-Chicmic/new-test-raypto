import React, { useState, useMemo } from "react";
import styled from "styled-components";
import { ChevronDown, ChevronRight } from "lucide-react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import IMAGES from "../../../assets/images";
import CustomTable from "../CustomTable";
import { useGetBetsHistoryQuery, GAME_HISTORY_TYPE } from "../../../store/api/gamesApi";
import { GAME_TYPES, CURRENCY } from "../../../constants/constants";
import { useTranslation } from "react-i18next";

const AccordionContainer = styled.div`
  // background: linear-gradient(270.86deg, rgba(32, 19, 82, 0.65) -34.88%, rgba(47, 82, 43, 0.65) 11.84%, rgba(32, 36, 31, 0.65) 116.59%, rgba(75, 15, 117, 0.65) 158.08%);
  background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  border: 1px solid #355421;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(35px);
  border-radius: var(--r-sm);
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
  border-radius: var(--r-sm);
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
  border-radius: var(--r-sm);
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
  border-radius: var(--r-sm);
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
  overflow-x: auto;
`;

const RankBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  // width: 32px;
  // height: 32px;
  border-radius: var(--r-sm);
  font-weight: 600;
  color: ${(props) => (props.$rank <= 3 ? "#96B487" : "#96B487")};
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
  border-radius: var(--r-md);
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
  border-radius: var(--r-sm);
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
  tabs = ["Big Wins", "Description"],
  data = {},
  description = {},
  gameType, // Game type ID from GAME_TYPES constant
}) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const tabKeys = {
    "Big Wins": "bigWins",
    "Lucky Wins": "luckyWins",
    "Challenges": "challenges",
    "Description": "description"
  };

  // Fetch Big Wins data from API (only when accordion is open and Big Wins tab is active)
  const { data: apiData, isLoading } = useGetBetsHistoryQuery(
    {
      type: GAME_HISTORY_TYPE.BIG_WINS,
      limit: 10,
      sortKey: 'createdAt',
      sortDirection: -1,
      page: 0,
    },
    {
      skip: !isOpen || activeTab !== "Big Wins", // Only fetch when accordion is open and Big Wins tab active
    }
  );

  // Currency icons mapping using CURRENCY constants
  const currencyIcons = useMemo(() => ({
    [CURRENCY.ETH]: IMAGES.ethcurrency,
    [CURRENCY.BTC]: IMAGES.bitcoincurrency,
    [CURRENCY.SOL]: IMAGES.solcurrency,
    [CURRENCY.DOGE]: IMAGES.dogecurrency,
    [CURRENCY.TRX]: IMAGES.trxcurrency,
    [CURRENCY.BNB]: IMAGES.bnbcurrency,
  }), []);

  // Get currency icon by currency ID
  const getCurrencyIcon = (currencyId) => {
    return currencyIcons[currencyId] || IMAGES.bitcoincurrency;
  };

  // Map game type to game name
  const getGameName = (type) => {
    const gameKeys = {
      [GAME_TYPES.DICE]: 'dice',
      [GAME_TYPES.MINES]: 'mines',
      [GAME_TYPES.KENO]: 'keno',
      [GAME_TYPES.LIMBO]: 'limbo',
      [GAME_TYPES.DRAGON_TOWER]: 'tower',
    };
    const key = gameKeys[type];
    return key ? t(`games.${key}.title`) : t('games.stats.unknown');
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Transform API data for the table
  const bigWinsData = useMemo(() => {
    const apiResults = apiData?.data?.data || [];

    // Filter by gameType if provided
    const filteredData = gameType
      ? apiResults.filter(bet => bet.type === gameType)
      : apiResults;

    return filteredData.map((bet, index) => ({
      rank: index + 1,
      user: bet.user?.name || bet.user?.wallet?.slice(0, 6) + '...' || 'Anonymous',
      date: formatDate(bet.createdAt),
      bet: bet.betAmount?.toFixed(2) || '0.00',
      multiplier: `${bet.rewardMultiplier?.toFixed(2) || '0.00'}x`,
      payout: bet.rewardAmount?.toFixed(2) || '0.00',
      currencyId: bet.currency,
      game: getGameName(bet.type),
    }));
  }, [apiData, gameType]);


  // Define columns configuration for CustomTable
  const columns = useMemo(() => [
    {
      header: t('games.stats.table.rank'),
      accessor: 'rank',
      className: 'th-collection',
      tdClassName: 'game',
      render: (row) => (
        <div className="table-headcell-left">
          <RankBadge $rank={row.rank}>{row.rank}</RankBadge>
        </div>
      ),
    },
    {
      header: t('games.stats.table.user'),
      accessor: 'user',
      className: 'th-collection',
      tdClassName: 'player',
      render: (row) => (
        <div className="table-headcell-left">
          <UserCell>{row.user}</UserCell>
        </div>
      ),
    },
    {
      header: t('games.stats.table.betAmount'),
      accessor: 'bet',
      className: 'th-borrow',
      tdClassName: 'table-value',
      render: (row) => (
        <div className="table-headcell-right">
          <AmountWithIcon>
            <CurrencyIcon src={getCurrencyIcon(row.currencyId)} alt="currency" />
            {row.bet}
          </AmountWithIcon>
        </div>
      ),
    },
    {
      header: t('games.stats.table.multiplier'),
      accessor: 'multiplier',
      className: 'th-borrow',
      tdClassName: 'table-value',
      render: (row) => (
        <div className="table-headcell-right">{row.multiplier}</div>
      ),
    },
    {
      header: t('games.stats.table.payout'),
      accessor: 'payout',
      className: 'th-borrow',
      tdClassName: 'table-value',
      render: (row) => (
        <div className="table-headcell-right">
          <AmountWithIcon>
            <CurrencyIcon src={getCurrencyIcon(row.currencyId)} alt="currency" />
            {row.payout}
          </AmountWithIcon>
        </div>
      ),
    },
  ], [currencyIcons,t]);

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
              <img loading="lazy" src={gameIcon} className="image-card" />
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

    // Use API data for Big Wins tab
    const tableData = activeTab === "Big Wins" ? bigWinsData : (data[activeTab] || []);

    return (
      <div className="table-bx raypto-original-table">
        <CustomTable
          columns={columns}
          data={tableData}
          rowKey={(row, index) => `${activeTab}-${index}`}
          noDataText={t('games.stats.table.noData')}
          enableScrollAnimation={false}
          className="accordian-bg"
          isLoading={isLoading && activeTab === "Big Wins"}
        />
      </div>
    );
  };

  return (
    <AccordionContainer >
      <AccordionHeader onClick={() => setIsOpen(!isOpen)}>
        <HeaderLeft className="raypto-originals">
          <GameTitle className="flex gap-2 items-center">
            <div className="logo-section">
              <img loading="lazy" src={IMAGES.fullLogo} alt="logo" />
            </div>
            {/* {gameName} */}
            <GameSubtitle>{t('games.stats.subtitle')}</GameSubtitle>
          </GameTitle>
          <StarIcon>
            <img loading="lazy" src={IMAGES.Star_Outline} alt="star" />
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
              {tabKeys[tab] ? t(`games.stats.tabs.${tabKeys[tab]}`) : tab}
            </Tab>
          ))}
        </TabsContainer>
        {renderContent()}
      </AccordionContent>
    </AccordionContainer>
  );
};

export default GameStatsAccordion;
