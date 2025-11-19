import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedOption: null,
  isSidebarOpen: false,
  prevSidebarOpen: false,
  isChatBoxOpen: false,
  prevChatBoxOpen: false,
  isChatBoxCollapsed: false,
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
  },
});

export const {
  setSelectedOption,
  setSidebarOpen,
  setPrevSidebarOpen,
  setChatBoxOpen,
  setPrevChatBoxOpen,
  setChatBoxCollapsed,
  setLoggedIn,
  setMobileScreen,
  setTabletScreen,
  setOpenDropdown,
  setSportsSelectedOption,
  setSelectedOptionCashier,
  setSelectedSport,
} = uiSlice.actions;

export default uiSlice.reducer;

