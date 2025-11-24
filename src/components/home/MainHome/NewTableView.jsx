import React, { useEffect, useState } from "react";

//assets
import { ReactComponent as IMG1 } from "../../../assets/images/Frame (28).svg?react";

import SectionHeader from "../../Common/SectionHeader/SectionHeader";
import GameInfoItem from "../../Common/TableView/GameInfoItem";
import { StyleTableView } from "../../Common/TableView/styles";
import { useAppSelector } from "../../../store/hooks";
import IMAGES from "../../../assets/images";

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



const NewTableView = () => {
  const isTabletScreen = useAppSelector((state) => state.ui.isTabletScreen);
  const filterOptions = ["MY BETS", "ALL BETS", "BIG WINS", "LUCKY WINS"];

  const [activeOption, setActiveOption] = useState(filterOptions[0]);
  const [uniqueKey, setUniqueKey] = useState(0);

  const handleOptionChange = (option) => {
    setActiveOption(option);
  };

  const [data, setData] = useState(gameInfoData);

useEffect(() => {
    const intervalId = setInterval(() => {
      setData((prevData) => {
        if (!prevData.length) return prevData;
        const updatedData = [...prevData];
        const lastItem = updatedData.pop();
        updatedData.unshift(lastItem);
        return updatedData;
      });
      setUniqueKey((prevKey) => prevKey + 1); // Increment the key to force re-render
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);
  return (
    <div className="bet-header">
      <div className="bet-header-main">
        <SectionHeader
          iconHeader={null}
          casinoText=""
          hasArrows={false}
          hasFilterOptions={true}
          onOptionChange={handleOptionChange}
          filterOptions={filterOptions}
        />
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
                  {
                    <>
                      <th class="th-collection">
                        <div>User</div>
                      </th>
                      <th class="th-borrow">
                        <div>Bet Amount</div>
                      </th>
                     
                    </>
                  }

                  <th class="th-borrow">
                    <div>Multiplier</div>
                  </th>
                  <th class="th-borrow">
                    <div>Payout</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.map((gameInfo, index) => (
                  <GameInfoItem
                    className="game-item"
                    key={index}
                    gameInfo={
                      // isTabletScreen
                      //   ? {
                      //       name: gameInfo.name,
                      //       multiplier: gameInfo.multiplier,
                      //       payout: gameInfo.payout,
                      //     }
                      //   : 
                        gameInfo
                    }
                    index={index}
                    uniqueKey={uniqueKey} // Pass the unique key to trigger re-render
                  />
                ))}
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
