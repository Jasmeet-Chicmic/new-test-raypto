import React, { useState, useRef } from "react";
import { DATA_CONTENT } from "../../../assets/MockData/mockData";
import ImagesSection from "../../Common/ImagesSection/ImagesSection";
import SearchAndFilters from "../../Common/SearchAndFilters/SearchAndFilters";
import Modal from "../Modal";
import ModalSidebar from "./ModalSidebar";
import { StyledSearchContent, StyledSearchTrigger } from "./styles";
import { useAppSelector, useAppDispatch } from "../../../store/hooks";
import {
    setSearchModalOpen,
    openModalExclusively,
} from "../../../store/slices/uiSlice";
import IMAGES from "../../../assets/images";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { useTranslation } from "react-i18next";
import {
    CATEGORY_TYPES,
    SUBCATEGORY_TYPES,
} from "../../../constants/searchFilters.constants";

const SearchModal = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const isTabletScreen = useAppSelector((state) => state.ui.isTabletScreen);
    const isSearchModalOpen = useAppSelector(
        (state) => state.ui.isSearchModalOpen
    );
    const isOpen = useAppSelector((state) => state.ui.isSearchModalOpen);

    // Use constants for category/subcategory instead of translated strings
    const [selectedCategory, setSelectedCategory] = useState(CATEGORY_TYPES.CASINO);
    const [selectedSubcategory, setSelectedSubcategory] = useState(SUBCATEGORY_TYPES.ALL_GAMES);
    const [query, setQuery] = useState("");
    const [isExpanded, setIsExpanded] = useState(false);

    // Refs for click outside detection
    const searchModalRef = useRef(null);
    const searchButtonRef = useRef(null);

    const handleClose = () => {
        dispatch(setSearchModalOpen(false));
    };

    const handleCategoryChange = (newCategory) => {
        setSelectedCategory(newCategory);
    };

    const handleSubcategoryChange = (newSubcategory) => {
        setSelectedSubcategory(newSubcategory);
    };

    // Use the custom hook for closing search modal on outside click
    useClickOutside(
        searchModalRef,
        () => {
            if (isOpen) {
                handleClose();
            }
        },
        [searchButtonRef] // Exception: don't close when clicking the search button
    );

    return (
        <>
            <div className="searchbar-top relative">
                <StyledSearchTrigger className={isExpanded ? "expanded" : ""}>
                    <input
                        type="text"
                        placeholder={t("searchModal.placeholder")}
                        value={query}
                        onFocus={() => setIsExpanded(true)}
                        onBlur={() => {
                            if (!query.trim()) {
                                setIsExpanded(false);
                            }
                        }}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <button
                        type="button"
                        className={`search-icon ${isSearchModalOpen ? "active" : ""}`}
                        onClick={() => {
                            if (!isTabletScreen) {
                                setIsExpanded((prev) => !prev || Boolean(query));
                            }
                            if (isOpen) {
                                // If already open, just close it
                                dispatch(setSearchModalOpen(false));
                            } else {
                                // Close all others and open search modal atomically
                                dispatch(openModalExclusively("search"));
                            }
                        }}
                        ref={searchButtonRef}
                    >
                        <img
                            loading="lazy"
                            src={IMAGES.SearchIcon}
                            width={16}
                            height={16}
                            alt="Search"
                        />
                    </button>
                </StyledSearchTrigger>
            </div>

            <Modal
                maxWidth={1408}
                maxHeight={"90vh"}
                isOpen={isOpen}
                onClose={handleClose}
                className="search-modal"
                canDismiss={false}
            >
                <StyledSearchContent
                    className="search-modal"
                    url={IMAGES.SearchIcon}
                    ref={searchModalRef}
                >
                    <div className="content-container">
                        <button className="close-btn lg:right-10 lg:absolute">
                            <img
                                loading="lazy"
                                src={IMAGES.CloseIcon}
                                width={16}
                                height={16}
                                alt="close"
                                onClick={handleClose}
                            />
                        </button>
                        <div className="div-container">
                            {!isTabletScreen && (
                                <ModalSidebar
                                    selectedSubcategory={selectedSubcategory}
                                    onSubcategoryChange={handleSubcategoryChange}
                                />
                            )}
                            <div className="game-container">
                                <h1 className="title">{t("searchModal.selectGame")}</h1>

                                <div className="serach-bar">
                                    <SearchAndFilters
                                        className="search-filters"
                                        hasSortByOptions={true}
                                        hasProviderOptions={true}
                                    />
                                </div>

                                <div className="game-list">
                                    <ImagesSection
                                        onClick={handleClose}
                                        className="images-section"
                                        category={selectedCategory}
                                        subcategory={selectedSubcategory}
                                        images={DATA_CONTENT}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </StyledSearchContent>
            </Modal>
        </>
    );
};

export default SearchModal;
