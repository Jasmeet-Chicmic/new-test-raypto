import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedOption: null,
  isSidebarOpen: false,
  prevSidebarOpen: false,
  isChatBoxOpen: false,
  prevChatBoxOpen: false,
  isChatBoxCollapsed: false,
  isSearchModalOpen: false,
  isLoggedIn: false,
  isMobileScreen: false,
  isTabletScreen: false,
  openDropdown: "",
  sportsSelectedOption: "/home",
  selectedOptionCashier: "Deposit",
  selectedSport: "/soccer",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSelectedOption(state, action) {
      state.selectedOption = action.payload;
    },
    setSidebarOpen(state, action) {
      state.isSidebarOpen = action.payload;
    },
    setPrevSidebarOpen(state, action) {
      state.prevSidebarOpen = action.payload;
    },
    setChatBoxOpen(state, action) {
      state.isChatBoxOpen = action.payload;
    },
    setPrevChatBoxOpen(state, action) {
      state.prevChatBoxOpen = action.payload;
    },
    setChatBoxCollapsed(state, action) {
      state.isChatBoxCollapsed = action.payload;
    },
    setSearchModalOpen(state, action) {
      state.isSearchModalOpen = action.payload;
    },
    setLoggedIn(state, action) {
      state.isLoggedIn = action.payload;
    },
    setMobileScreen(state, action) {
      state.isMobileScreen = action.payload;
    },
    setTabletScreen(state, action) {
      state.isTabletScreen = action.payload;
    },
    setOpenDropdown(state, action) {
      state.openDropdown = action.payload;
    },
    setSportsSelectedOption(state, action) {
      state.sportsSelectedOption = action.payload;
    },
    setSelectedOptionCashier(state, action) {
      state.selectedOptionCashier = action.payload;
    },
    setSelectedSport(state, action) {
      state.selectedSport = action.payload;
    },
    openModalExclusively(state, action) {
      // Close all modals first
      state.isSidebarOpen = false;
      state.isChatBoxOpen = false;
      state.isSearchModalOpen = false;
      state.openDropdown = "";
      
      // Open the specified modal
      const modalType = action.payload;
      if (modalType === "sidebar") {
        state.isSidebarOpen = true;
      } else if (modalType === "chatbox") {
        state.isChatBoxOpen = true;
      } else if (modalType === "search") {
        state.isSearchModalOpen = true;
      } else if (modalType === "notification") {
        state.openDropdown = "notifications";
      }
      // If modalType is null/undefined, just close all (toggle off behavior)
    },
  },
});

export const {
  setSelectedOption,
  setSidebarOpen,
  setPrevSidebarOpen,
  setChatBoxOpen,
  setPrevChatBoxOpen,
  setChatBoxCollapsed,
  setSearchModalOpen,
  setLoggedIn,
  setMobileScreen,
  setTabletScreen,
  setOpenDropdown,
  setSportsSelectedOption,
  setSelectedOptionCashier,
  setSelectedSport,
  openModalExclusively,
} = uiSlice.actions;

export default uiSlice.reducer;

