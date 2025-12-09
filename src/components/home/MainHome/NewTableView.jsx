import React, { useEffect, useMemo, useState } from "react";

//assets
import { ReactComponent as IMG1 } from "../../../assets/images/Frame (28).svg?react";

import SectionHeader from "../../Common/SectionHeader/SectionHeader";
import { useAppSelector } from "../../../store/hooks";
import IMAGES from "../../../assets/images";
import NumberDropdown from "../../Common/NumberDropdown/NumberDropdown";
import useIsMobile from "../../../hooks/useIsMobile";
import CustomTable from "./CustomTable";

const baseGameInfoData = [
  {
    name: "Raypto Slots",
    player: "Mira",
    bet: "123",
    multiplier: "2.00",
    payout: "0.15",
  },
  {
    name: "Raypto Slots",
    player: "Ryan",
    bet: "123",
    multiplier: "2.00",
    payout: "0.15",
  },
  {
    name: "Raypto Roulette",
    player: "Corey",
    bet: "123",
    multiplier: "2.00",
    payout: "0.15",
  },
  {
    name: "Raypto Crash",
    player: "Lydia",
    bet: "123",
    multiplier: "2.00",
    payout: "0.15",
  },
  {
    name: "Raypto Video Slots",
    player: "Skylar",
    bet: "123",
    multiplier: "2.00",
    payout: "0.15",
  },
  {
    name: "Raypto Poker",
    player: "Mira",
    bet: "123",
    multiplier: "2.00",
    payout: "0.15",
  },
  {
    name: "Raypto Slots",
    player: "Roger",
    bet: "123",
    multiplier: "2.00",
    payout: "0.15",
  },
];

const currencyIcons = [
  IMAGES.solcurrency,
  IMAGES.bitcoincurrency,
  IMAGES.ethcurrency,
  IMAGES.dogecurrency,
  IMAGES.trxcurrency,
  IMAGES.bnbcurrency,
];

const gameInfoData = baseGameInfoData.map((item, index) => ({
  ...item,
  betIcon: currencyIcons[index % currencyIcons.length],
  payoutIcon: currencyIcons[(index + 2) % currencyIcons.length],
}));

const BASE_FILTER_OPTIONS = ["ALL BETS", "BIG WINS"];
const LOGGED_IN_FILTER_OPTIONS = ["MY BETS", ...BASE_FILTER_OPTIONS];

const NewTableView = () => {
  const { isTabletScreen, isLoggedIn } = useAppSelector((state) => state.ui);
  const isMobile = useIsMobile();
  const filterOptions = useMemo(
    () => (isLoggedIn ? LOGGED_IN_FILTER_OPTIONS : BASE_FILTER_OPTIONS),
    [isLoggedIn]
  );

  const [activeOption, setActiveOption] = useState(filterOptions[0]);

  useEffect(() => {
    setActiveOption(filterOptions[0]);
  }, [filterOptions]);

  const handleOptionChange = (option) => {
    setActiveOption(option);
  };

  const [visibleCount, setVisibleCount] = useState(6);
  const [data, setData] = useState(gameInfoData.slice(0, visibleCount));

  useEffect(() => {
    setData((prevData) => {
      const expandedData = [...prevData];
      while (expandedData.length < visibleCount) {
        expandedData.push(gameInfoData[expandedData.length % gameInfoData.length]);
      }
      return expandedData.slice(0, visibleCount);
    });
  }, [visibleCount]);

  const handleVisibleCountChange = (value) => {
    setVisibleCount(value);
    setData((prevData) => {
      const expandedData = [...prevData];
      while (expandedData.length < value) {
        expandedData.push(gameInfoData[expandedData.length % gameInfoData.length]);
      }
      return expandedData.slice(0, value);
    });
  };

  // Define columns configuration
  const columns = useMemo(() => {
    const baseColumns = [
      {
        header: 'Game',
        className: 'th-collection',
        tdClassName: 'game',
        accessor: 'name',
        render: (row) => (
          <>
            <a href="/game/pragmaticexternal:FruitParty1">
              <div className="game-icon">
                <img src={IMAGES.slotIcon} alt="Fruit Party" />
              </div>
            </a>
            <a
              href="/game/pragmaticexternal:FruitParty1"
              style={{ color: "rgb(255, 255, 255)" }}
            >
              {row.name}
            </a>
          </>
        ),
      },
    ];

    // Add additional columns only if not mobile
    if (!isMobile) {
      baseColumns.push(
        {
          header: 'User',
          className: 'th-collection',
          tdClassName: 'player',
          accessor: 'player',
          render: (row) => (
            <div className="icon-name" size="14">
              <div className="name" style={{ color: "white", fontWeight: "500" }}>
                {row.player}
              </div>
            </div>
          ),
        },
        {
          header: 'Bet Amount',
          className: 'th-borrow',
          tdClassName: 'table-value',
          accessor: 'bet',
          render: (row) => (
            <div className="flex items-center gap-1">
              {row.betIcon && (
                <img src={row.betIcon} alt="Bet currency" className="w-[14px] h-[14px]" />
              )}
              <span>${row.bet}</span>
            </div>
          ),
        },
        {
          header: 'Multiplier',
          className: 'th-borrow',
          tdClassName: 'table-value',
          accessor: 'multiplier',
          render: (row) => <span>{row.multiplier}x</span>,
        }
      );
    }

    // Always add payout column
    baseColumns.push({
      header: 'Payout',
      className: 'th-borrow',
      tdClassName: 'table-value',
      accessor: 'payout',
      render: (row) => (
        <div className="flex items-center gap-1">
          {row.payoutIcon && (
            <img src={row.payoutIcon} alt="Payout currency" className="w-[14px] h-[14px]" />
          )}
          <span>${row.payout}</span>
        </div>
      ),
    });

    return baseColumns;
  }, [isMobile]);

  return (
    <div className="bet-header">
      <div className="bet-header-main">
        <div className="flex items-center justify-between">
          <SectionHeader
            iconHeader={null}
            casinoText=""
            hasArrows={false}
            hasFilterOptions={true}
            onOptionChange={handleOptionChange}
            filterOptions={filterOptions}
          />

          <NumberDropdown
            className="number-dropdown"
            defaultValue={visibleCount}
            onChange={handleVisibleCountChange}
          />
        </div>
      </div>

      <CustomTable
        columns={columns}
        data={data}
        rowKey={(row, index) => `${index}`}
        noDataText="No bets found"
        enableScrollAnimation={false}
        animationInterval={1000}
      />

      {/* end */}
    </div>
  );
};

export default NewTableView;
