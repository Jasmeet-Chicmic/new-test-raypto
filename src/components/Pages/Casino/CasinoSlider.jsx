import {Swiper, SwiperSlide} from "swiper/react";
import {Pagination, Autoplay} from "swiper/modules";
import styled from "styled-components";
import {useState, useEffect, useRef, useCallback, useMemo, memo} from "react";
import "swiper/css";
import "swiper/css/pagination";
import {toast} from "react-toastify";
import {useTranslation} from "react-i18next";
import useIsMobile from "../../../hooks/useIsMobile";
import useCountdown from "../../../hooks/useCountdown";
import {
 useGetBonusSlidesForUserQuery,
 useClaimBonusMutation,
} from "../../../store/api/bonusApi";
import {
 CasinoSliderSkeleton,
 CasinoSliderMobileSkeleton,
} from "./CasinoSliderSkeleton";
import {useAppSelector} from "../../../store/hooks";
import {API_BASE_URL} from "../../../constants/routes.constants";
import "./CasinoSlider.css";
// Preload images to prevent reloading on view switch
const preloadImages = (imageUrls) => {
 imageUrls.forEach((url) => {
  const img = new Image();
  img.src = url;
 });
};

const SliderWrapper = styled.section`
 width: 100%;
 // margin: 1.5rem auto 2rem;
 // max-width: 1221px;
 // aspect-ratio: 1171 / 395;
 // .swiper {
 //   width: 100%;
 //   height: 100%;
 // }

 // .swiper-slide {
 //   height: 100%;
 // }

 .swiper-pagination-bullet {
  background: #3e536d;
  opacity: 1;
 }

 .swiper-pagination-bullet-active {
  background: #78d423;
 }

 /* Mobile-specific styles */
 // &.mobile-slider {
 //   margin: 1rem auto 1.5rem;

 //   .swiper-pagination {
 //     bottom: 0.5rem;
 //   }

 //   .swiper-pagination-bullet {
 //     width: 8px;
 //     height: 8px;
 //     margin: 0 4px;
 //   }
 // }

 // /* Desktop-specific styles */
 // &.desktop-slider {
 //   .swiper-pagination-bullet {
 //     width: 12px;
 //     height: 12px;
 //     margin: 0 6px;
 //   }
 // }
`;

const PromoGrid = styled.div`
 display: grid;
 column-gap: 1%;
 row-gap: 3%;
 width: 100%;
 height: 100%;
 grid-template-columns: ${({$columns}) => $columns};
 grid-template-rows: ${({$rows}) => $rows};
 grid-template-areas: ${({$areas}) =>
  $areas.map((row) => `"${row}"`).join(" ")};
 transition: opacity 0.2s ease;
 // margin-left: 20px;

 /* Mobile-specific grid adjustments */
 &.mobile-layout {
  column-gap: 0;
  row-gap: 1rem;
  min-height: auto;
 }
`;

const PromoCard = styled.article`
 position: relative;
 // overflow: hidden;
 border-radius: 22px;
 padding: 1.5rem;
 display: flex;
 flex-direction: column;
 justify-content: flex-end;
 height: 100%;
 // max-height: calc(100% - 24px);
 // max-height: calc(444px - 24px);
 // background: #00ff85;
 grid-area: ${({$area}) => $area};
 color: #fff;
 isolation: isolate;
 // width: calc(100% - 24px);
 // margin: 0 auto;
 // min-height: 200px;

 &::after {
  // content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
   180deg,
   rgba(7, 12, 19, 0.2) 0%,
   rgba(4, 7, 12, 0.85) 100%
  );
  z-index: 0;
 }

 /* Mobile-specific card adjustments */
 @media (max-width: 768px) {
  padding: 1rem;
  border-radius: 16px;
  // min-height: 320px;
 }
 @media (max-width: 500px) {
  padding: 1rem;
  border-radius: 16px;
  // min-height: 220px;
 }
`;

const CardImage = styled.img`
 position: absolute;
 top: 0;
 left: 0;
 width: 100%;
 height: 100%;
 object-fit: cover;
 object-position: center;
 border-radius: 20px;
 z-index: -1;
`;

const CardContent = styled.div`
 position: absolute;
 z-index: 1;
 display: flex;
 top: 0;
 flex-direction: column;
 gap: 0.65rem;
 width: calc(100% - 40px);
 height: calc(100% - 30px);

 @media (max-width: 640px) {
  width: calc(100% - 20px);
  height: calc(100% - 20px);
 }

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

const CardCta = styled.button``;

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

// Mobile-specific layout configurations (simpler, single column)
const mobileLayoutConfigs = {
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
  columns: "repeat(1, minmax(0, 1fr))",
  rows: "repeat(2, minmax(0, 1fr))",
  areas: ["card0", "card1"],
 },
 3: {
  columns: "repeat(1, minmax(0, 1fr))",
  rows: "repeat(3, minmax(0, 1fr))",
  areas: ["card0", "card1", "card2"],
 },
 4: {
  columns: "repeat(1, minmax(0, 1fr))",
  rows: "repeat(4, minmax(0, 1fr))",
  areas: ["card0", "card1", "card2", "card3"],
 },
};

const FALLBACK_BACKGROUNDS = [
 "linear-gradient(135deg, #1d2b55, #162037)",
 "linear-gradient(135deg, #1f5135, #122721)",
 "linear-gradient(135deg, #1b1f4b, #0e111c)",
 "linear-gradient(135deg, #4c1e30, #1a0b11)",
];

// Card ID mappings for CSS classNames (to maintain UI styles)
const cardIdMappings = ["lady", "coin", "chest", "panda"];

// Button and Timer position constants
const BUTTON_TIMER_POSITION = {
 TOP_LEFT: 1,
 TOP_RIGHT: 2,
 BOTTOM_LEFT: 3,
 BOTTOM_RIGHT: 4,
};

// Helper to get position class name
const getPositionClassName = (position) => {
 switch (position) {
  case BUTTON_TIMER_POSITION.TOP_LEFT:
   return "position-top-left";
  case BUTTON_TIMER_POSITION.TOP_RIGHT:
   return "position-top-right";
  case BUTTON_TIMER_POSITION.BOTTOM_LEFT:
   return "position-bottom-left";
  case BUTTON_TIMER_POSITION.BOTTOM_RIGHT:
  default:
   return "position-bottom-right";
 }
};

// CardTimerAndButton component - uses useCountdown hook for live updates and button state
const CardTimerAndButton = ({
 card,
 onClaimBonus,
 claimingBonusId,
 claimedBonusIds,
 token,
 t,
}) => {
 const timeRemaining = useCountdown(card.expireAt);
 const isExpired = !timeRemaining || timeRemaining.isExpired;
 const positionClass = getPositionClassName(card.buttonAndTimerPosition);

 return (
  <div className={`timer-cta ${positionClass}`}>
   {card.expireAt && !isExpired && (
    <>
     <p>Time left</p>
     <div className="timerbx">
      <p className="timer"> {timeRemaining.hours}</p>
      <p className="timer"> {timeRemaining.minutes}</p>
      <p className="timer"> {timeRemaining.seconds}</p>
     </div>
    </>
   )}
   {card.ctaLabel ? (
    <CardCta
     type="button"
     className={`card-btn ${(card.expireAt && isExpired) ? "expired grayscale" : ""}`}
     disabled={
      card.isClaimed ||
      claimedBonusIds.has(card.bonusId) ||
      claimingBonusId === card.bonusId ||
      !token ||
      (card.expireAt && isExpired)
     }
     onClick={() => onClaimBonus?.(card.bonusId)}
    >
     {claimingBonusId === card.bonusId ? (
      <span className="btn-loader"></span>
     ) : card.isClaimed || claimedBonusIds.has(card.bonusId) ? (
      t("bonus.claimed")
     ) : card.expireAt && isExpired ? (
      t("bonus.expired")
     ) : (
      t("bonus.claim")
     )}
    </CardCta>
   ) : null}
  </div>
 );
};

// Transform API data to desktop promoSlides format
const transformToPromoSlides = (apiData) => {
 if (!apiData?.data?.data) return [];

 // Sort slides by number of bonuses in decreasing order
 const sortedData = [...apiData.data.data].sort(
  (a, b) => (b.bonuses?.length || 0) - (a.bonuses?.length || 0)
 );

 return sortedData.map((slide, slideIndex) => ({
  id: `${slideIndex + 1}`, // Use index-based ID for CSS classNames (e.g., "1", "2", "3")
  slideId: slide._id, // Store the actual backend slide ID for API calls
  cards: slide.bonuses.map((bonus, cardIndex) => ({
   id: bonus._id, // Use backend ID for React key
   cssClass: cardIdMappings[cardIndex] || `card-${cardIndex}`, // CSS className for styling
   bonusId: bonus._id, // Store the actual bonus ID for API calls
   image: bonus.backgroundImageUrl
    ? `${API_BASE_URL}/${bonus.backgroundImageUrl}`
    : undefined,
   objectImage: bonus.objectImageUrl
    ? `${API_BASE_URL}/${bonus.objectImageUrl}`
    : undefined,
   expireAt: bonus.expireAt, // Pass expireAt for CountdownTimer component
   ctaLabel: bonus.buttonText || undefined,
   isClaimed: bonus.isClaimed,
   buttonAndTimerPosition:
    bonus.buttonAndTimerPosition || BUTTON_TIMER_POSITION.BOTTOM_RIGHT,
  })),
 }));
};

// Transform API data to mobile promoSlidesForMobile format
// For mobile, each bonus becomes its own slide (one card per slide)
const transformToMobileSlides = (apiData) => {
 if (!apiData?.data?.data) return [];

 const mobileSlides = [];
 let slideCounter = 1;

 apiData.data.data.forEach((slide) => {
  slide.bonuses.forEach((bonus) => {
   mobileSlides.push({
    id: `mobile-${slideCounter}`,
    cards: [
     {
      id: bonus._id, // Use backend ID for React key
      cssClass: "lady", // CSS className for styling
      bonusId: bonus._id, // Store the actual bonus ID for API calls
      image: bonus.mobileBackgroundImageUrl
       ? `${API_BASE_URL}/${bonus.mobileBackgroundImageUrl}`
       : undefined,
      expireAt: bonus.expireAt, // Pass expireAt for CountdownTimer component
      ctaLabel: bonus.buttonText || undefined,
      isClaimed: bonus.isClaimed,
      buttonAndTimerPosition:
       bonus.buttonAndTimerPosition || BUTTON_TIMER_POSITION.BOTTOM_RIGHT,
     },
    ],
   });
   slideCounter++;
  });
 });

 return mobileSlides;
};

// Handler for button click - prints bonus ID (to be integrated with API later)
const handleBonusClick = (bonusId) => {
 console.log("Bonus clicked, ID:", bonusId);
 // TODO: Call API with bonusId when backend is ready
};

const PromoSlide = memo(
 ({
  cards,
  isMobile = false,
  swiperRef,
  onClaimBonus,
  claimingBonusId,
  claimedBonusIds,
 }) => {
  const {t} = useTranslation();
  const gridRef = useRef(null);
  const token = useAppSelector((state) => state.auth.token);
  useEffect(() => {
   if (!isMobile || !gridRef.current) return;

   const updateSwiperHeight = () => {
    // Trigger Swiper to recalculate height
    if (swiperRef?.current?.swiper) {
     swiperRef.current.swiper.updateAutoHeight();
    }
   };

   // Check if images are loaded
   const images = gridRef.current.querySelectorAll("img");
   let loadedCount = 0;
   const totalImages = images.length;

   if (totalImages === 0) {
    // No images, update immediately
    updateSwiperHeight();
   } else {
    // Wait for all images to load
    images.forEach((img) => {
     if (img.complete) {
      loadedCount++;
     } else {
      img.onload = () => {
       loadedCount++;
       if (loadedCount === totalImages) {
        setTimeout(updateSwiperHeight, 100);
       }
      };
      img.onerror = () => {
       loadedCount++;
       if (loadedCount === totalImages) {
        setTimeout(updateSwiperHeight, 100);
       }
      };
     }
    });

    // If all images were already loaded
    if (loadedCount === totalImages) {
     setTimeout(updateSwiperHeight, 100);
    }
   }

   // Re-measure on resize
   const resizeObserver = new ResizeObserver(() => {
    updateSwiperHeight();
   });

   if (gridRef.current) {
    resizeObserver.observe(gridRef.current);
   }

   return () => {
    resizeObserver.disconnect();
   };
  }, [cards, isMobile, swiperRef]);

  if (!cards?.length) {
   return null;
  }

  const limitedCards = cards.slice(0, 4);
  const configs = isMobile ? mobileLayoutConfigs : layoutConfigs;
  const config = configs[limitedCards.length] ?? configs[1];

  return (
   <>
    <PromoGrid
     ref={gridRef}
     className={`slider-main ${isMobile ? "mobile-layout" : "desktop-layout"}`}
     $columns={config.columns}
     $rows={config.rows}
     $areas={config.areas}
    >
     {limitedCards.map((card, index) => (
      <PromoCard
       className={`slider-item slider-${index}`}
       key={card.id ?? index}
       $area={`card${index}`}
      >
       {card.objectImage && (
        <img
         fetchPriority="high"
         src={card.objectImage}
         width={100}
         height={100}
         className={"left-image"}
         alt={card.headline || ""}
        />
       )}
       {card.image && (
        <CardImage
         fetchpriority="high"
         src={card.image}
         width={100}
         height={100}
         className="bg"
         alt={card.headline || ""}
        />
       )}
       <CardContent className="card-content">
        {/* {card.tag ? <CardTag>{card.tag}</CardTag> : null} */}

        {card.headline ? <h3>{card.headline}</h3> : null}

        {card.timerImage && (
         <img
          src={card.timerImage}
          width={100}
          height={100}
          alt="timer"
          className="timer-icon"
         />
        )}
        <CardTimerAndButton
         card={card}
         onClaimBonus={onClaimBonus}
         claimingBonusId={claimingBonusId}
         claimedBonusIds={claimedBonusIds}
         token={token}
         t={t}
        />
       </CardContent>
      </PromoCard>
     ))}
    </PromoGrid>
   </>
  );
 }
);

const CasinoSlider = () => {
 const isChatBoxOpen = useAppSelector((state) => state.ui.isChatBoxOpen);
 const isSidebarOpen = useAppSelector((state) => state.ui.isSidebarOpen);
 const token = useAppSelector((state) => state.auth.token);
 const swiperRef = useRef(null);

 // Fetch bonus slides from API (refetch when component mounts or token changes)
 const {data: apiResponse, isLoading} = useGetBonusSlidesForUserQuery(
  {token}, // Pass token as arg so query refetches when user logs in
  {
   refetchOnMountOrArgChange: true,
  }
 );

 // Claim bonus mutation
 const [claimBonus, {isLoading: isClaiming}] = useClaimBonusMutation();

 // Track which bonus is currently being claimed
 const [claimingBonusId, setClaimingBonusId] = useState(null);

 // Track locally claimed bonuses to avoid refetching
 const [claimedBonusIds, setClaimedBonusIds] = useState(new Set());

 // Handler for claiming bonus
 const handleClaimBonus = useCallback(
  async (bonusId) => {
   if (!bonusId || isClaiming) return;
   setClaimingBonusId(bonusId);
   try {
    await claimBonus(bonusId).unwrap();
    toast.success("Bonus claimed successfully!");
    // Update local state instead of refetching to avoid re-render
    setClaimedBonusIds((prev) => new Set([...prev, bonusId]));
   } catch (error) {
    console.error("Failed to claim bonus:", error);
    toast.error(error?.data?.message || "Failed to claim bonus");
   } finally {
    setClaimingBonusId(null);
   }
  },
  [claimBonus, isClaiming]
 );

 // Calculate breakpoint based on sidebar and chat box states
 const breakpoint = useMemo(() => {
  if (isChatBoxOpen && isSidebarOpen) {
   // Both open: highest breakpoint
   return 1024;
  } else if (isChatBoxOpen || isSidebarOpen) {
   // One open: medium breakpoint
   return 1024;
  } else {
   // Neither open: default breakpoint
   return 1024;
  }
 }, [isChatBoxOpen, isSidebarOpen]);

 const isMobile = useIsMobile(breakpoint);

 // Transform API data based on viewport
 const transformedSlides = useMemo(() => {
  if (!apiResponse?.data) return [];
  return isMobile
   ? transformToMobileSlides(apiResponse)
   : transformToPromoSlides(apiResponse);
 }, [isMobile, apiResponse]);

 // Force Swiper to update when slides data changes
 useEffect(() => {
  if (swiperRef.current?.swiper) {
   // Update swiper to reflect new slides
   swiperRef.current.swiper.update();
   // Reset to first slide when switching between mobile/desktop
   swiperRef.current.swiper.slideTo(0, 0);
   // Update pagination
   swiperRef.current.swiper.updateSlides();
   swiperRef.current.swiper.updateSlidesClasses();
  }
 }, [transformedSlides, isMobile]);

 // Mobile-specific slider configuration
 const mobileSwiperProps = {
  slidesPerView: 1,
  spaceBetween: 16,
  watchSlidesProgress: true,
  updateOnWindowResize: true,
  pagination: {
   clickable: true,
   dynamicBullets: true,
  },
  modules: [Pagination, Autoplay],
 };

 // Desktop slider configuration
 const desktopSwiperProps = {
  slidesPerView: 1,
  spaceBetween: 24,
  pagination: {
   clickable: true,
  },
  modules: [Pagination, Autoplay],
 };

 const swiperProps = isMobile ? mobileSwiperProps : desktopSwiperProps;

 // Show skeleton loader while fetching data
 if (isLoading) {
  return (
   <SliderWrapper
    className={`slider-wrapper mainbanner ${
     isMobile ? "mobile-slider" : "desktop-slider"
    }`}
   >
    {isMobile ? <CasinoSliderMobileSkeleton /> : <CasinoSliderSkeleton />}
   </SliderWrapper>
  );
 }

 // Don't render if no slides
 if (!transformedSlides.length) {
  return null;
 }

 return (
  <SliderWrapper
   className={`slider-wrapper mainbanner ${
    isMobile ? "mobile-slider" : "desktop-slider"
   }`}
  >
   <Swiper
    key={`swiper-${isMobile ? "mobile" : "desktop"}-${
     transformedSlides.length
    }`}
    ref={swiperRef}
    className="slider-view-in"
    {...swiperProps}
    autoplay={{
     delay: 2500,
     disableOnInteraction: false,
    }}
   >
    {transformedSlides.map((slide) => (
     <SwiperSlide
      key={slide.id}
      className={`slider-slide slideritem-${slide.id}`}
     >
      <PromoSlide
       cards={slide.cards}
       isMobile={isMobile}
       className={`slider-slide-inner`}
       swiperRef={swiperRef}
       onClaimBonus={handleClaimBonus}
       claimingBonusId={claimingBonusId}
       claimedBonusIds={claimedBonusIds}
      />
     </SwiperSlide>
    ))}
   </Swiper>
  </SliderWrapper>
 );
};

export default CasinoSlider;
