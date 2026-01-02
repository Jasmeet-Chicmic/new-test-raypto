import styled from "styled-components";

export const StyledCasinoSection = styled.div`
 min-height: 235px;

 .game-slider-swiper {
  width: 100%;
  padding: 4px 0;
  margin-inline: 0;
 }

 .game-slide {
  width: auto;
  height: auto;
 }

 /* Hide default Swiper navigation (we use custom arrows in SectionHeader) */
 .swiper-button-next,
 .swiper-button-prev {
  display: none;
 }
`;
