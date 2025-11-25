import React from "react";
import { StyledCardMessage } from "./styles";
import IMAGES from "../../../assets/images";

const CardMessage = ({ rankIcon, playerName, messageText }) => {
  return (
    <StyledCardMessage className="message-item">
      <div class="container-name flex flex-row justify-start items-start gap-3" >
        <div class="icon w-[45px] h-[45px] rounded-full overflow-hidden">
          <img src={IMAGES.User1} alt="" scale="1" />
        </div>
        <div className="message-text flex flex-col justify-center items-start gap-1">
          <div class="name">{playerName}:</div>
          <span
            class="message"
            dangerouslySetInnerHTML={{ __html: messageText ?? "" }}
          />
        </div>
      </div>
    </StyledCardMessage>
  );
};

export default CardMessage;
