import React from "react";
import IMG3 from "../../../assets/images/IMAGE (12).webp";
import IMG2 from "../../../assets/images/IMAGE (32).webp";
import { StyleGameItem } from "./styles";
import IMAGES from "../../../assets/images";

const GameInfoItem = ({ gameInfo, index, uniqueKey }) => {
  const { name, player, time, bet, multiplier, payout, betIcon, payoutIcon } = gameInfo;

  return (
    <>
      <StyleGameItem index={index} key={uniqueKey} className="game-itm">
        {name && (
          <td class="game">
            <div>
              <a href="/game/pragmaticexternal:FruitParty1">
                <div class="game-icon">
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
          <td class="player">
            <div>
              <div class="icon-name" size="14">
                {/* <div size="21" class="icon">
                    <img loading="lazy" src={IMG3} alt="Platinum 1" scale="0.72" />
                  </div> */}
                <div class="name" style={{ color: "white", fontWeight: "500" }}>
                  {player}
                </div>
              </div>
            </div>
          </td>
        )}
        {time && (
          <td class="table-value">
            <div>{time}s</div>
          </td>
        )}
        {bet && (
          <td class="table-value">
            <div className="flex items-center gap-1">
              {betIcon ? (
                <img loading="lazy" width={14} height={14} src={betIcon} alt="Bet currency" className="w-[14px] h-[14px]" />
              ) : null}
              <span>${bet}</span>
            </div>
          </td>
        )}
        {multiplier && (
          <td class="table-value">
            <div>
              <span>{multiplier}x</span>
            </div>
          </td>
        )}
        {payout && (
          <td class="table-value">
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

export default GameInfoItem;
