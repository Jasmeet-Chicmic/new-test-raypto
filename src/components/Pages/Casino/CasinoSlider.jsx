import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import styled from "styled-components";
import "swiper/css";
import "swiper/css/pagination";
import CONTAINER_IMG_1 from "../../../assets/images/casinoslider/container1.png";
import CONTAINER_IMG_2 from "../../../assets/images/casinoslider/container2.png";
import CONTAINER_IMG_3 from "../../../assets/images/casinoslider/container3.png";
import CONTAINER_IMG_4 from "../../../assets/images/casinoslider/container4.png";
import CONTAINER_IMG_5 from "../../../assets/images/casinoslider/container5.png";

import BANNER_IMG_1 from "../../../assets/banners/banner1.png";
import BANNER_IMG_2 from "../../../assets/banners/banner2.png";
import BANNER_IMG_3 from "../../../assets/banners/banner3.png";
import BANNER_IMG_4 from "../../../assets/banners/banner4.png";
import BANNER_IMG_5 from "../../../assets/banners/banner-lady.png";


import IMAGES from "../../../assets/images";

const SliderWrapper = styled.section`
  width: 100%;
  margin: 1.5rem 0 2rem;

  .swiper {
    width: 100%;
  }

  .swiper-pagination-bullet {
    background: #3e536d;
    opacity: 1;
  }

  .swiper-pagination-bullet-active {
    background: #f7f24a;
  }
`;

const PromoGrid = styled.div`
  display: grid;
  column-gap: 1%;
  row-gap: 3%;
  width: 100%;
  // max-width: 1080px;
  height: 444px;
  min-height: 200px;
  max-height: 100%;
  grid-template-columns: ${({ $columns }) => $columns};
  grid-template-rows: ${({ $rows }) => $rows};
  grid-template-areas: ${({ $areas }) => $areas.map((row) => `"${row}"`).join(" ")};
  transition: opacity 0.2s ease;
  // margin-left: 20px;
`;

const PromoCard = styled.article`
  position: relative;
  // overflow: hidden;
  border-radius: 22px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  max-height: calc(100% - 24px);
  // max-height: calc(444px - 24px);
  // background: #00ff85;
  grid-area: ${({ $area }) => $area};
  color: #fff;
  isolation: isolate;
  // width: calc(100% - 24px);
  // margin: 0 auto;

  &::after {
    // content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(7, 12, 19, 0.2) 0%, rgba(4, 7, 12, 0.85) 100%);
    z-index: 0;
  }
`;

const CardImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  // object-fit: contain;
  object-position: center;
  border-radius: 20px;
  z-index: -1;
`;

const CardContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;

  h3 {
    font-size: 1.25rem;
    font-weight: 700;
    line-height: 1.3;
  }

  p {
    font-size: 0.95rem;
    color: #e1e5f3;
  }
`;

const CardTag = styled.span`
  align-self: flex-start;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: rgba(4, 7, 12, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.25);
`;

const CardCta = styled.button`
  align-self: flex-start;
  padding: 0.65rem 1.5rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
  border: none;
  background: linear-gradient(135deg, #00ff85, #7cffc6);
  color: #020509;
  cursor: pointer;
  transition: transform 0.15s ease;

  &:hover {
    transform: translateY(-1px) scale(1.01);
  }
`;

const layoutConfigs = {
  0: {
    columns: "repeat(1, minmax(0, 1fr))",
    rows: "repeat(1, minmax(0, 1fr))",
    areas: ["card0"],
  },
  1: {
    columns: "repeat(1, minmax(0, 1fr))",
    rows: "repeat(1, minmax(0, 1fr))",
    areas: ["card0"],
  },
  2: {
    columns: "repeat(2, minmax(0, 1fr))",
    rows: "repeat(1, minmax(0, 1fr))",
    areas: ["card0 card1"],
  },
  3: {
    columns: "repeat(2, minmax(0, 1fr))",
    rows: "repeat(2, minmax(0, 1fr))",
    areas: ["card0 card1", "card0 card2"],
  },
  4: {
    columns: "45% 25% 28%",
    rows: "repeat(2, minmax(0, 1fr))",
    areas: ["card0 card1 card3", "card0 card2 card3"],
  },
};

const FALLBACK_BACKGROUNDS = ["linear-gradient(135deg, #1d2b55, #162037)", "linear-gradient(135deg, #1f5135, #122721)", "linear-gradient(135deg, #1b1f4b, #0e111c)", "linear-gradient(135deg, #4c1e30, #1a0b11)"];

const promoSlides = [
  {
    id: "1",
    cards: [
      {
        id: "lady",
        // image: CONTAINER_IMG_4,
        image: BANNER_IMG_1,
        objectImage:BANNER_IMG_5,
        // timerImage:IMAGES.TIMER_ICON,
        tag: "Featured",
        headline: "Play with $5000 Bonus + Free Spins",
        subline: "Time left",
        subline2:" 08", 
        subline3:" 45", 
        subline4:" 12",
        ctaLabel: "Claim Bonus",
      },
      {
        id: "coin",
        image: BANNER_IMG_2,
        // image: CONTAINER_IMG_1,
        // objectImage:IMAGES.COIN,
        headline: "Need help?",
        subline: "Get all info you need",
        ctaLabel: "Learn more",
      },
      {
        id: "chest",
        image: BANNER_IMG_3,
        // image: CONTAINER_IMG_2,
        // objectImage:IMAGES.CHEST,
        headline: "Check our selected bonuses",
        ctaLabel: "Claim",
      },
      {
        id: "panda",
        image: BANNER_IMG_4,
        // image:CONTAINER_IMG_3,
        // objectImage:IMAGES.PANDA,
        headline: "Rank board",
        subline: "Play games and get 1st",
        ctaLabel: "Play now",
      },
    ],
  },
  {
    id: "2",
    cards: [
      {
        id: "second-slider",
        image: CONTAINER_IMG_5,
        // tag: "Featured",
        // headline: "Play with $5000 Bonus + Free Spins",
        // subline: "Time left 08 : 45 : 12",
        // ctaLabel: "Claim Bonus",
      }
     
    ],
  },
];

const PromoSlide = ({ cards }) => {
  if (!cards?.length) {
    return null;
  }

  const limitedCards = cards.slice(0, 4);
  const config = layoutConfigs[limitedCards.length] ?? layoutConfigs[1];

  return (
    <>
    
    <PromoGrid className="slider-main"  $columns={config.columns} $rows={config.rows} $areas={config.areas}>
      {limitedCards.map((card, index) => (
        <PromoCard className={`slider-item slider-${index}`} key={card.id ?? index} $area={`card${index}`}>
          {card.objectImage && <img src={card.objectImage} className={card.id} alt={card.headline || ""} />}
          {card.image && <CardImage src={card.image} alt={card.headline || ""} />}
          <CardContent className="card-content">
            {/* {card.tag ? <CardTag>{card.tag}</CardTag> : null} */}

            {/* {card.headline ? <h3>{card.headline}</h3> : null} */}
            {/* {card.subline ? <p>{card.subline}</p> : null} */}
            {/* {card.subline2 ? <p className="timer">{card.subline2}</p> : null} */}
            {/* {card.timerImage && <img src={card.timerImage} alt="timer" className="timer-icon" />} */}
            {/* {card.ctaLabel ? <CardCta type="button" className="card-btn">{card.ctaLabel}</CardCta> : null} */}
          </CardContent>
        </PromoCard>
      ))}
    </PromoGrid> 

    </>
  );
};

const CasinoSlider = () => {
  return (
    <SliderWrapper className="slider-wrapper mainbanner">
      <Swiper className="slider-view-in" slidesPerView={1} spaceBetween={24} pagination={{ clickable: true }} modules={[Pagination]}>
        {promoSlides.map((slide) => (
          <SwiperSlide key={slide.id} className={`slider-slide slideritem-${slide.id}`}>
            <PromoSlide cards={slide.cards} className={`slider-slide-inner`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </SliderWrapper>
  );
};

export default CasinoSlider;
