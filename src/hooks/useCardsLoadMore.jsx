import { useEffect, useState } from "react";
import { SUBCATEGORY_TYPES } from "../constants/searchFilters.constants";

const useCardsLoadMore = (category, subcategory, images) => {
  const [visibleCards, setVisibleCards] = useState(35);
  const [filteredImages, setFilteredImages] = useState([]);

  useEffect(() => {
    let localFilteredImages = [];

    if (category && subcategory) {
      const categoryData = images.categories.find(
        (cat) => cat.name === category
      );

      if (categoryData) {
        // Handle ALL_GAMES case - show all cards from all subcategories
        if (subcategory === SUBCATEGORY_TYPES.ALL_GAMES) {
          localFilteredImages = categoryData.subcategories.flatMap(
            (subcat) => subcat.cards
          );
        } else {
          // Find specific subcategory
          const subcategoryData = categoryData.subcategories.find(
            (subcat) => subcat.name === subcategory
          );
          if (subcategoryData) {
            localFilteredImages = subcategoryData.cards.map((card) => card);
          }
        }
      }
    } else {
      localFilteredImages = images.CASINO_IMAGES || [];
    }

    setFilteredImages(localFilteredImages);
  }, [category, subcategory, images]);

  const loadMoreImages = () => {
    setVisibleCards((prevCount) => prevCount + 14);
  };

  return { visibleCards, filteredImages, loadMoreImages };
};

export default useCardsLoadMore;
