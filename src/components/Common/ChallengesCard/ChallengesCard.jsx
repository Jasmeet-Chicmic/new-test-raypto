import React from "react";
import { StyleChallengesCard } from "./styles";

import RANK_ICON from "../../../assets/images/rank-icon-gold.webp";
import CHALLENGES_ROLLBIT from "../../../assets/images/roll-bit-challenges.webp";
import FEATURED_TITLE from "../../../assets/images/tile-label-featured.svg";
import IMAGES from "../../../assets/images";

const ChallengesCard = () => {
  return (
    <StyleChallengesCard>
      <div className="card-image">
        <img loading="lazy" src={CHALLENGES_ROLLBIT} alt="Rollbot Bonanza" />
      </div>
      <div className="card-text">
        <p className="description">First to hit x1,000.00 with min $1,000.00 bet</p>
        <div className="prize-pot">
          <div className="key">Prize Pot</div>
          <div className="value">$4,000.00</div>
        </div>
        <div className="creator">
          <div className="key">Creator</div>
          <div className="value" size="12">
            <div size="18" className="rank-icon">
              <img loading="lazy" src={IMAGES.usericon} width={18} height={18} alt="Gold 1" scale="0.72" />
            </div>
            <div className="name">Razer</div>
          </div>
        </div>
      </div>
      <div className="featured">
        <img loading="lazy" src={FEATURED_TITLE} alt="Featured" />
        <span>Featured</span>
      </div>
    </StyleChallengesCard>
  );
};

export default ChallengesCard;
