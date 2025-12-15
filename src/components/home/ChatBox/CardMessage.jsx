import React from "react";
import { StyledCardMessage } from "./styles";
import IMAGES from "../../../assets/images";
import { CUSTOM_EMOJIS } from "./ChatBox";
import { truncateAddress } from "../../../utils/formatters";

const CardMessage = ({ message }) => {
  return (
    <StyledCardMessage className="message-item">
      <div class="container-name flex flex-row justify-start items-start gap-3">
        <div class="icon w-[45px] h-[45px] rounded-full overflow-hidden">
          <img loading="lazy" src={IMAGES.User1} alt="" scale="1" />
        </div>
        <div className="message-text flex flex-col justify-center items-start gap-1">
          <div class="name">
            {message?.senderUser?.name || truncateAddress(message?.senderUser?.wallet)}:
          </div>
          <span
            class="message"
            dangerouslySetInnerHTML={{
              __html:
                message?.message?.replaceAll(
                  /:([a-zA-Z0-9_]+):/g,
                  (match, p1) => {
                    const selected = CUSTOM_EMOJIS?.find(
                      (emoji) => emoji.id === p1
                    );
                    return selected
                      ? `<img loading="lazy" src="${selected.imgUrl}" alt="${p1}" />`
                      : match;
                  }
                ) ?? "",
            }}
          />
        </div>
      </div>
    </StyledCardMessage>
  );
};

export default CardMessage;
