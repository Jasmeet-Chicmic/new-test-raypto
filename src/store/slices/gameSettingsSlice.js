import { createSlice } from "@reduxjs/toolkit";

const defaultSettings = {
  isMaxBetEnabled: false,
  isInstantBetEnabled: false,
  isAnimationsEnabled: true,
  isHotkeysEnabled: false,
};

const initialState = {
  // Settings are stored per game type
  // Example: { 1: { isMaxBetEnabled: true, ... }, 2: { isMaxBetEnabled: false, ... } }
  byGameType: {},
};

const gameSettingsSlice = createSlice({
  name: "gameSettings",
  initialState,
  reducers: {
    toggleMaxBet(state, action) {
      const gameType = action.payload;
      if (!state.byGameType[gameType]) {
        state.byGameType[gameType] = { ...defaultSettings };
      }
      state.byGameType[gameType].isMaxBetEnabled = !state.byGameType[gameType].isMaxBetEnabled;
    },
    setMaxBet(state, action) {
      const { gameType, value } = action.payload;
      if (!state.byGameType[gameType]) {
        state.byGameType[gameType] = { ...defaultSettings };
      }
      state.byGameType[gameType].isMaxBetEnabled = value;
    },
    toggleAnimations(state, action) {
      const gameType = action.payload;
      if (!state.byGameType[gameType]) {
        state.byGameType[gameType] = { ...defaultSettings };
      }
      state.byGameType[gameType].isAnimationsEnabled = !state.byGameType[gameType].isAnimationsEnabled;
    },
    setAnimations(state, action) {
      const { gameType, value } = action.payload;
      if (!state.byGameType[gameType]) {
        state.byGameType[gameType] = { ...defaultSettings };
      }
      state.byGameType[gameType].isAnimationsEnabled = value;
    },
    toggleInstantBet(state, action) {
      const gameType = action.payload;
      if (!state.byGameType[gameType]) {
        state.byGameType[gameType] = { ...defaultSettings };
      }
      state.byGameType[gameType].isInstantBetEnabled = !state.byGameType[gameType].isInstantBetEnabled;
    },
    setInstantBet(state, action) {
      const { gameType, value } = action.payload;
      if (!state.byGameType[gameType]) {
        state.byGameType[gameType] = { ...defaultSettings };
      }
      state.byGameType[gameType].isInstantBetEnabled = value;
    },
    toggleHotkeys(state, action) {
      const gameType = action.payload;
      if (!state.byGameType[gameType]) {
        state.byGameType[gameType] = { ...defaultSettings };
      }
      state.byGameType[gameType].isHotkeysEnabled = !state.byGameType[gameType].isHotkeysEnabled;
    },
    setHotkeys(state, action) {
      const { gameType, value } = action.payload;
      if (!state.byGameType[gameType]) {
        state.byGameType[gameType] = { ...defaultSettings };
      }
      state.byGameType[gameType].isHotkeysEnabled = value;
    },
    resetGameSettings(state, action) {
      const gameType = action.payload;
      if (gameType) {
        state.byGameType[gameType] = { ...defaultSettings };
      } else {
        state.byGameType = {};
      }
    },
  },
});

export const {
  toggleMaxBet,
  setMaxBet,
  toggleInstantBet,
  setInstantBet,
  toggleAnimations,
  setAnimations,
  toggleHotkeys,
  setHotkeys,
  resetGameSettings,
} = gameSettingsSlice.actions;

// Selector to get settings for a specific game type
export const selectGameSettings = (state, gameType) => {
  return state.gameSettings.byGameType[gameType] || defaultSettings;
};

export default gameSettingsSlice.reducer;
