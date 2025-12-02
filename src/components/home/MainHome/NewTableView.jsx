import React, { useEffect, useMemo, useState } from "react";

//assets
import { ReactComponent as IMG1 } from "../../../assets/images/Frame (28).svg?react";

import SectionHeader from "../../Common/SectionHeader/SectionHeader";
import GameInfoItem from "../../Common/TableView/GameInfoItem";
import { StyleTableView } from "../../Common/TableView/styles";
import { useAppSelector } from "../../../store/hooks";
import IMAGES from "../../../assets/images";
import NumberDropdown from "../../Common/NumberDropdown/NumberDropdown";
import useIsMobile from "../../../hooks/useIsMobile";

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
  const [uniqueKey, setUniqueKey] = useState(0);

  useEffect(() => {
    setActiveOption(filterOptions[0]);
  }, [filterOptions]);

  const handleOptionChange = (option) => {
    setActiveOption(option);
  };

  const [visibleCount, setVisibleCount] = useState(6);
  const [data, setData] = useState(gameInfoData.slice(0, visibleCount));

useEffect(() => {
    // const intervalId = setInterval(() => {
    //   setData((prevData) => {
    //     if (!prevData.length) return prevData;
    //     const updatedData = [...prevData];
    //     const lastItem = updatedData.pop();
    //     updatedData.unshift(lastItem);
    //     return updatedData;
    //   });
    //   setUniqueKey((prevKey) => prevKey + 1); // Increment the key to force re-render
    // }, 1000);

    // return () => {
    //   clearInterval(intervalId);
    // };
  }, []);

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
      <div className="leaderboard-lists">
          <div className="leaderboard-in">
            <StyleTableView className="table-leader">
            <table>
              <thead>
                <tr>
                  <th class="th-collection">
                    <div>Game</div>
                  </th>
                  {!isMobile ? (
                    <>
                      <th class="th-collection">
                        <div>User</div>
                      </th>
                      <th class="th-borrow">
                        <div>Bet Amount</div>
                      </th>
                      <th class="th-borrow">
                        <div>Multiplier</div>
                      </th>
                    </>
                  ) : null}

                  <th class="th-borrow">
                    <div>Payout</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.map((gameInfo, index) => {
                  const displayGameInfo = isMobile
                    ? {
                        name: gameInfo.name,
                        payout: gameInfo.payout,
                        payoutIcon: gameInfo.payoutIcon,
                      }
                    : gameInfo;
                  return (
                    <GameInfoItem
                      className="game-item"
                      key={`${uniqueKey}-${index}`}
                      gameInfo={displayGameInfo}
                      index={index}
                      uniqueKey={uniqueKey} // Pass the unique key to trigger re-render
                    />
                  );
                })}
              </tbody>
            </table>
          </StyleTableView>
          </div>
      </div>

      {/* end */}
    </div>
  );
};

export default NewTableView;
