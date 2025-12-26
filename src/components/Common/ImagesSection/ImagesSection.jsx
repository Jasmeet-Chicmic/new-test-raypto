import React, {useEffect, useState, useMemo} from "react";
import {useNavigate} from "react-router-dom";
import useCardsLoadMore from "../../../hooks/useCardsLoadMore";
import Button from "../Buttons/Button";
import HoverableImage from "../HoverableImage/HoverableImage";
import NotFound from "../NotFound/NotFound";
import {StyledImageSection} from "./styles";
import {useAppSelector} from "../../../store/hooks";
import {useGetGameConfigsListForUserQuery} from "../../../store/api/gamesApi";
import {ImagesSectionSkeleton} from "../GameCardSkeleton";

const ImagesSection = ({category, subcategory, images, onClick}) => {
 const searchState = useAppSelector((state) => state.search);
 const navigate = useNavigate();
 const {visibleCards, filteredImages, loadMoreImages} = useCardsLoadMore(
  category,
  subcategory,
  images
 );

 // Fetch game configs list
 const {data: configsData, isLoading: isConfigsLoading} =
  useGetGameConfigsListForUserQuery({
   limit: 50,
   sortKey: "createdAt",
   sortDirection: -1,
  });

 // Create a map for quick lookup of game configs
 const configsMap = useMemo(() => {
  const map = {};
  if (configsData?.data?.data) {
   configsData.data.data.forEach((config) => {
    map[config.type] = config;
   });
  }
  return map;
 }, [configsData]);

 // Local state for sorting
 const [sortedImages, setSortedImages] = useState(filteredImages);

 useEffect(() => {
  // Apply filtering based on the search state
  const filteredImagesAgain = filteredImages.filter((image) => {
   const passesSearchQuery = image.name
    ?.toLowerCase()
    ?.includes(searchState.searchQuery?.toLowerCase());
   const passesProviderFilter = 
    searchState.selectedProvider === "All" ||
    image.provider === searchState.selectedProvider;
   const passesSortFilter =
    searchState.selectedSort === "Alphabetical"
     ? true
     : searchState.selectedSort === "Alphabetical Z-A"
     ? true
     : searchState.selectedSort === "Popular" ||
       image.sort === searchState.selectedSort;

   return passesSearchQuery && passesProviderFilter && passesSortFilter;
  });

  if (searchState.selectedSort === "Alphabetical") {
   filteredImagesAgain.sort((a, b) => a.name.localeCompare(b.name));
  } else if (searchState.selectedSort === "Alphabetical Z-A") {
   filteredImagesAgain.sort((a, b) => b.name.localeCompare(a.name));
  }

  setSortedImages(filteredImagesAgain);
 }, [
  searchState.selectedSort,
  searchState.searchQuery,
  searchState.selectedProvider,
  filteredImages,
 ]);

 return (
  <StyledImageSection>
   {isConfigsLoading ? (
    <ImagesSectionSkeleton />
   ) : (
    <>
     <div className="image-cards">
      {sortedImages?.slice(0, visibleCards).map((image, index) => {
       const config = image.gameType ? configsMap[image.gameType] : null;
       const isMaintenance = config ? config.isMaintenance : false;
       const isEnabled = config ? config.isEnabled : true;
       const isDisabled = image.isDisabled || !isEnabled;

       return (
        <button
         type="button"
         key={`${image.name}-${index}`}
         className="image-card-button"
         onClick={() => {
          if (!isDisabled && !isMaintenance && image.path) {
           navigate(image.path);
           onClick && onClick();
          }
         }}
         style={{
          cursor: isDisabled || isMaintenance ? "not-allowed" : "pointer",
         }}
        >
         <HoverableImage
          src={image.img}
          alt="casino"
          isDisabled={isDisabled}
          isMaintenance={isMaintenance}
         />
        </button>
       );
      })}
     </div>
     {/* {sortedImages?.length >= visibleCards && (
      <div className="btn-wrapper">
       <Button className="button-load-more" onClick={loadMoreImages}>
        Load More
       </Button>
      </div>
     )} */}
     {sortedImages?.length === 0 ? <NotFound text="NO GAMES FOUND" /> : null}
    </>
   )}
  </StyledImageSection>
 );
};

export default ImagesSection;
