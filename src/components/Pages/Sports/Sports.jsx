import React from "react";

import SportSection from "./Common/SportSection/SportSection";

import { ReactComponent as LIVE_MATCHES } from "../../../assets/images/live-matches.svg?react";
import { ReactComponent as TOP_MATCHES } from "../../../assets/images/top-matches.svg?react";
import NoSportFound from "./Common/SportSection/NoSportFound";
import FooterSports from "./MyBets/FooterSports";
import {
  SportsBannerImage,
  StyledSportsContainer,
} from "./StyledSportsContainer";
import { useAppSelector } from "../../../store/hooks";

const Sports = () => {
  const sportsSelectedOption = useAppSelector((state) => state.ui.sportsSelectedOption);

  return (
    <StyledSportsContainer>
      {sportsSelectedOption === "/home" || sportsSelectedOption === "" ? (
        <>
          <SportsBannerImage />
          <SportSection titleIcon={<TOP_MATCHES />} hasBigContainer={true} />
          <SportSection
            titleIcon={<LIVE_MATCHES />}
            isLive={true}
            hasBigContainer={true}
          />
          <SportSection titleIcon={<LIVE_MATCHES />} />
        </>
      ) : (
        <NoSportFound />
      )}
      <FooterSports />
    </StyledSportsContainer>
  );
};

export default Sports;
