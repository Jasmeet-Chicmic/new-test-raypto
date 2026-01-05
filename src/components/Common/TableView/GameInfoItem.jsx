import React from "react";
import IMG3 from "../../../assets/images/IMAGE (12).webp";
import IMG2 from "../../../assets/images/IMAGE (32).webp";
import { StyleGameItem } from "./styles";
import IMAGES from "../../../assets/images";
import PropTypes from "prop-types";
const GameInfoItem = ({ gameInfo, index, uniqueKey }) => {
  const { name, player, time, bet, multiplier, payout, betIcon, payoutIcon } = gameInfo;

  return (
    <>
      <StyleGameItem index={index} key={uniqueKey} className="game-itm">
        {name && (
          <td className="game">
            <div>
              <a href="/game/pragmaticexternal:FruitParty1">
                <div className="game-icon">
                  <img loading="lazy" width={18} height={16} src={IMAGES.slotIcon} alt="Fruit Party" />
                </div>
              </a>
              <a
                href="/game/pragmaticexternal:FruitParty1"
                style={{ color: "rgb(255, 255, 255)" }}
              >
                {name}
              </a>
            </div>
          </td>
        )}
        {player && (
          <td className="player">
            <div>
              <div className="icon-name" size="14">
                {/* <div size="21" className="icon">
                    <img loading="lazy" src={IMG3} alt="Platinum 1" scale="0.72" />
                  </div> */}
                <div className="name" style={{ color: "white", fontWeight: "500" }}>
                  {player}
                </div>
              </div>
            </div>
          </td>
        )}
        {time && (
          <td className="table-value">
            <div>{time}s</div>
          </td>
        )}
        {bet && (
          <td className="table-value">
            <div className="flex items-center gap-1">
              {betIcon ? (
                <img loading="lazy" width={14} height={14} src={betIcon} alt="Bet currency" className="w-[14px] h-[14px]" />
              ) : null}
              <span>${bet}</span>
            </div>
          </td>
        )}
        {multiplier && (
          <td className="table-value">
            <div>
              <span>{multiplier}x</span>
            </div>
          </td>
        )}
        {payout && (
          <td className="table-value">
            <div className="flex items-center gap-1">
              {payoutIcon ? (
                <img loading="lazy" width={14} height={14} src={payoutIcon} alt="Payout currency" className="w-[14px] h-[14px]" />
              ) : null}
              <span>${payout}</span>
            </div>
          </td>
        )}
        {/* {index !== data.length - 1 && <div className="spacer" />} */}
      </StyleGameItem>
    </>
  );
};

GameInfoItem.propTypes = {
  gameInfo: PropTypes.object,
  index: PropTypes.number,
  uniqueKey: PropTypes.string,
};

export default GameInfoItem;
