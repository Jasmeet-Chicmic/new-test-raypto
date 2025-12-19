import React from "react";
import { ReactComponent as STEAM } from "../../../assets/images/Frame (22).svg?react";
import { ReactComponent as TWITCH } from "../../../assets/images/Frame (23).svg?react";
import { ReactComponent as METAMASK } from "../../../assets/images/Frame (24).svg?react";
import SocialMediaButton from "../Buttons/SocialMediaButton/SocialMediaButton";

import FULL_LOGO from "../../../assets/LOGO/full-logo.webp";
import SMALL_LOGO_NO_BG from "../../../assets/LOGO/small-logo.webp";
//import SMALL_LOGO_BLACK_BG from "../../../assets/LOGO/LOGO.webp";
import RegisterModal from "../Modals/RegisterModal";
import { StyledBanner } from "./StyledBanner";

const Banner = () => {
  return (
    <StyledBanner className="container">
      <div className="main-content w-full @xl:w-auto">
        <img loading="lazy" src={FULL_LOGO} alt="logo" height={35} width={172} style={{ maxHeight: "40px" }} />
        <p className="main-heading">
          Experience true innovation with the highest rewards program within the
          industry.
        </p>

        <RegisterModal buttonText="REGISTER NOW" modalOption="register" />

        <p className="or-join-with">Or join with</p>

        <div className="social-media-container flex-col @xl:flex-row">
          <SocialMediaButton
            socialIcon={STEAM}
            socialName={"Steam"}
            url={"https://steamcommunity.com"}
          />
          <SocialMediaButton
            socialIcon={TWITCH}
            socialName={"Twitch"}
            url={"https://www.twitch.tv"}
          />
          <SocialMediaButton
            socialIcon={METAMASK}
            socialName={"Metamask"}
            url={"https://metamask.io"}
          />
        </div>
      </div>

      <div className="side-text hidden @xl:block">
        <p className="leverage-text">1000X LEVERAGE CRYPTO FUTURES</p>
        <p className="small-text">
          Instant execution, 0% slippage, 0% fees on loss
        </p>
      </div>
    </StyledBanner>
  );
};

export default Banner;
