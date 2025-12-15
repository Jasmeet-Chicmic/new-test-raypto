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
import { NAVIGATION_LABEL_MAP } from "../../../constants/navigationButtons";
import IMAGES from "../../../assets/images";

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
  const dispatch = useAppDispatch();
  const selectedOption = useAppSelector((state) => state.ui.selectedOption);

  const placeholderLabel = useMemo(() => {
    if (selectedOption && NAVIGATION_LABEL_MAP[selectedOption]) {
      return NAVIGATION_LABEL_MAP[selectedOption];
    }

    if (selectedOption) {
      return selectedOption.replace(/[^a-zA-Z]/g, " ").split("-").join(" ").trim();
    }

    return "option";
  }, [selectedOption]);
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
  }, [dispatch, providerOptions, sortByOptions, collectionOptions, traitsOptions]);

  return (
    <StyledSearchFilters className="search-filters flex flex-wrap gap-2">
      <div className="search-filters-input-container flex relative flex-1 w-full">
        <SearchInput
          className="search-filters-input"
          type="text"
          placeholder={`Search ${placeholderLabel}`}
          // placeholder="Search"
          value={searchState.searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
        <div className="searchbar-icon">
          <img loading="lazy" src={IMAGES.SearchIcon} width={16} height={16} alt="search" />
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
            label="Provider"
            selectedOption={searchState.selectedProvider}
            onSelectOption={(value) => dispatch(setSelectedProvider(value))}
            hasSearchInput={true}
          />
        )}
        {hasSortByOptions && (
          <Dropdown
            options={sortByOptions}
            label="Sort by"
            selectedOption={searchState.selectedSort}
            onSelectOption={(value) => dispatch(setSelectedSort(value))}
          />
        )}
        {hasCollectionOptions && (
          <Dropdown
            options={collectionOptions}
            label="Collection"
            selectedOption={searchState.selectedCollection}
            onSelectOption={(value) => dispatch(setSelectedCollection(value))}
          />
        )}
        {hasTraitsOptions && (
          <Dropdown
            options={traitsOptions}
            label="Traits"
            selectedOption={searchState.selectedTrait}
            onSelectOption={(value) => dispatch(setSelectedTrait(value))}
          />
        )}
      </div>
    </StyledSearchFilters>
  );
};

export default SearchAndFilters;
