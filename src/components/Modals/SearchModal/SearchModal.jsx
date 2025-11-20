import React, { useState } from "react";
import { DATA_CONTENT } from "../../../assets/MockData/mockData";
import { ReactComponent as SEARCH_ICON } from "../../../assets/images/navbar-search-icon.svg?react";
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import CloseButtonModal from "../CloseButtonModal";
import Modal from "../Modal";
import ModalSidebar from "./ModalSidebar";
import { StyledSearchContent, StyledSearchTrigger } from "./styles";
import { useAppSelector } from "../../../store/hooks";
import IMAGES from "../../../assets/images";

const SearchModal = () => {
  const isTabletScreen = useAppSelector((state) => state.ui.isTabletScreen);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Casino");
  const [selectedSubcategory, setSelectedSubcategory] =
    useState("AK_ORIGINALS");

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleCategoryChange = (newCategory) => {
    setSelectedCategory(newCategory);
  };

  const handleSubcategoryChange = (newSubcategory) => {
    setSelectedSubcategory(newSubcategory);
  };

  return (
    <>
      <div className="searchbar-top relative">
        <StyledSearchTrigger type="button" onClick={() => setIsOpen(true)}>
          <span className="placeholder">Search Your Game</span>
          <span className="seachbox-icon">
            {/* <SEARCH_ICON /> */}
            <img src={IMAGES.SearchIcon} alt="" />
          </span>
        </StyledSearchTrigger>
      </div>

      <Modal
        maxWidth={1408}
        maxHeight={"90vh"}
        isOpen={isOpen}
        onClose={handleClose}
      >
        <StyledSearchContent
          url={
            "https://rollbit.com/static/media/hero-rlb-bot.80736408d58b43236799.jpg"
          }
        >
          <CloseButtonModal onClick={handleClose} />
          <div class="content-container">
            <div className="div-container">
              {!isTabletScreen && (
                <ModalSidebar
                  selectedCategory={selectedCategory}
                  onCategoryChange={handleCategoryChange}
                />
              )}
              <div className="game-container">
                <h1 class="title">Select Game</h1>

                <SearchAndFilters
                  hasSortByOptions={true}
                  hasProviderOptions={true}
                />

                <ImagesSection
                  category={selectedCategory}
                  subcategory={selectedSubcategory}
                  images={DATA_CONTENT}
                />
              </div>
            </div>
          </div>
        </StyledSearchContent>
      </Modal>
    </>
  );
};

export default SearchModal;
