import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchQuery: "",
  selectedProvider: "All",
  selectedSort: "All",
  selectedCollection: "All",
  selectedTrait: "All",
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedProvider(state, action) {
      state.selectedProvider = action.payload;
    },
    setSelectedSort(state, action) {
      state.selectedSort = action.payload;
    },
    setSelectedCollection(state, action) {
      state.selectedCollection = action.payload;
    },
    setSelectedTrait(state, action) {
      state.selectedTrait = action.payload;
    },
    resetSearchState() {
      return initialState;
    },
  },
});

export const {
  setSearchQuery,
  setSelectedProvider,
  setSelectedSort,
  setSelectedCollection,
  setSelectedTrait,
  resetSearchState,
} = searchSlice.actions;

export default searchSlice.reducer;

