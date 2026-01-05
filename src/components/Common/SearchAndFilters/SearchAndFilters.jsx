import React, { useEffect, useMemo, useRef, useState } from "react";

import {
  COLLECTION_OPTIONS,
  PROVIDER_OPTIONS,
  SORT_BY_OPTIONS,
  TRAITS_OPTIONS,
} from "../../../assets/MockData/dropdownsData";

import { useLocation, useNavigate } from "react-router-dom";
import Dropdown from "../Dropdowns/Dropdown";
import SwitchToggle from "../SwitchToggle/SwitchToggle";
import { SearchInput, StyledSearchFilters } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  setSearchQuery,
  setSelectedProvider,
  setSelectedSort,
  setSelectedCollection,
  setSelectedTrait,
  resetSearchState,
} from "../../../store/slices/searchSlice";
import IMAGES from "../../../assets/images";
import { useTranslation } from "react-i18next";
import PropTypes from "prop-types";
const SearchAndFilters = ({
  hasSwitchToggle = false,
  labelSwitchToggle,
  hasProviderOptions = false,
  hasSortByOptions = false,
  hasCollectionOptions = false,
  hasTraitsOptions = false,
  providerOptions = PROVIDER_OPTIONS,
  sortByOptions = SORT_BY_OPTIONS,
  collectionOptions = COLLECTION_OPTIONS,
  traitsOptions = TRAITS_OPTIONS,
}) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const selectedOption = useAppSelector((state) => state.ui.selectedOption);

  const placeholderLabel = useMemo(() => {
    // Map of route paths to translation keys
    const NAVIGATION_KEY_MAP = {
      '/casino': 'navigation.lobby',
      '/raypto-originals': 'navigation.raypto',
      '/slots': 'navigation.slots',
      '/game-shows': 'navigation.shows',
      '/live-casino': 'navigation.live',
      '/with-sidebets': 'navigation.sidebets',
      '/bonus-battles': 'navigation.battles',
    };

    if (selectedOption && NAVIGATION_KEY_MAP[selectedOption]) {
      return t(NAVIGATION_KEY_MAP[selectedOption]);
    }

    if (selectedOption) {
      return selectedOption
        .replaceAll(/[^a-zA-Z]/g, " ")
        .split("-")
        .join(" ")
        .trim();
    }

    return t("searchAndFilters.option");
  }, [selectedOption, t]);
  const searchState = useAppSelector((state) => state.search);

  const navigate = useNavigate();
  const location = useLocation();

  const [isToggle, setIsToggle] = useState(false);
  const previousSearchStateRef = useRef(searchState);

  const updateURL = () => {
    if (searchState === previousSearchStateRef.current) {
      return;
    }

    const queryParams = new URLSearchParams();

    if (searchState.searchQuery) {
      queryParams.set("query", searchState.searchQuery);
    }

    if (searchState.selectedProvider !== providerOptions?.[0].label) {
      queryParams.set("provider", searchState.selectedProvider);
    }

    if (searchState.selectedSort !== sortByOptions?.[0].label) {
      queryParams.set("sort", searchState.selectedSort);
    }

    if (searchState.selectedCollection !== collectionOptions?.[0].label) {
      queryParams.set("collection", searchState.selectedCollection);
    }

    if (searchState.selectedTrait !== traitsOptions?.[0].label) {
      queryParams.set("trait", searchState.selectedTrait);
    }

    // Update the previousSearchState reference
    previousSearchStateRef.current = searchState;

    const currentPath = location.pathname;

    navigate(`${currentPath}?${queryParams.toString()}`);
  };

  useEffect(() => {
    updateURL();
  }, [searchState]);

  useEffect(() => {
    dispatch(setSelectedProvider(providerOptions?.[0].label));
    dispatch(setSelectedSort(sortByOptions?.[0].label));
    dispatch(setSelectedCollection(collectionOptions?.[0].label));
    dispatch(setSelectedTrait(traitsOptions?.[0].label));

    return () => {
      dispatch(resetSearchState());
      dispatch(setSelectedProvider(providerOptions?.[0].label));
      dispatch(setSelectedSort(sortByOptions?.[0].label));
      dispatch(setSelectedCollection(collectionOptions?.[0].label));
      dispatch(setSelectedTrait(traitsOptions?.[0].label));
    };
  }, [
    dispatch,
    providerOptions,
    sortByOptions,
    collectionOptions,
    traitsOptions,
  ]);

  return (
    <StyledSearchFilters className="search-filters flex flex-wrap gap-2">
      <div className="search-filters-input-container flex relative flex-1 w-full">
        <SearchInput
          className="search-filters-input"
          type="text"
          placeholder={`${t("searchAndFilters.search")} ${placeholderLabel}`}
          // placeholder="Search"
          value={searchState.searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
        <div className="searchbar-icon">
          <img
            loading="lazy"
            src={IMAGES.SearchIcon}
            width={16}
            height={16}
            alt="search"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {hasSwitchToggle && (
          <SwitchToggle
            checked={isToggle}
            toggle={setIsToggle}
            label={labelSwitchToggle}
          />
        )}
        {hasProviderOptions && (
          <Dropdown
            options={providerOptions}
            label={t("searchAndFilters.provider")}
            selectedOption={searchState.selectedProvider}
            onSelectOption={(value) => dispatch(setSelectedProvider(value))}
            hasSearchInput={true}
          />
        )}
        {hasSortByOptions && (
          <Dropdown
            options={sortByOptions}
            label={t("searchAndFilters.sortBy")}
            selectedOption={searchState.selectedSort}
            onSelectOption={(value) => dispatch(setSelectedSort(value))}
          />
        )}
        {hasCollectionOptions && (
          <Dropdown
            options={collectionOptions}
            label={t("searchAndFilters.collection")}
            selectedOption={searchState.selectedCollection}
            onSelectOption={(value) => dispatch(setSelectedCollection(value))}
          />
        )}
        {hasTraitsOptions && (
          <Dropdown
            options={traitsOptions}
            label={t("searchAndFilters.traits")}
            selectedOption={searchState.selectedTrait}
            onSelectOption={(value) => dispatch(setSelectedTrait(value))}
          />
        )}
      </div>
    </StyledSearchFilters>
  );
};

SearchAndFilters.propTypes = {
 hasSwitchToggle: PropTypes.bool,
 labelSwitchToggle: PropTypes.string,
 hasProviderOptions: PropTypes.bool,
 hasSortByOptions: PropTypes.bool,
 hasCollectionOptions: PropTypes.bool,
 hasTraitsOptions: PropTypes.bool,
 providerOptions: PropTypes.array,
 sortByOptions: PropTypes.array,
 collectionOptions: PropTypes.array,
 traitsOptions: PropTypes.array,
};
export default SearchAndFilters;
