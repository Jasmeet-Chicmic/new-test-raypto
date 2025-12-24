import {createSlice} from "@reduxjs/toolkit";

const initialState = {
 configs: {}, // Map of game type to config object { isMaintenance, isEnabled, name }
 isLoading: false,
 error: null,
};

const gameConfigsSlice = createSlice({
 name: "gameConfigs",
 initialState,
 reducers: {
  setGameConfigs(state, action) {
   const configsArray = action.payload;
   const configsMap = {};
   configsArray.forEach((config) => {
    configsMap[config.type] = {
     isMaintenance: config.isMaintenance,
     isEnabled: config.isEnabled,
     name: config.name,
    };
   });
   state.configs = configsMap;
  },
  setLoading(state, action) {
   state.isLoading = action.payload;
  },
  setError(state, action) {
   state.error = action.payload;
  },
 },
});

export const {setGameConfigs, setLoading, setError} = gameConfigsSlice.actions;

export const selectGameConfigs = (state) => state.gameConfigs.configs;
export const selectIsGameMaintenance = (state, gameType) =>
 state.gameConfigs.configs[gameType]?.isMaintenance || false;
export const selectIsGameEnabled = (state, gameType) =>
 state.gameConfigs.configs[gameType]?.isEnabled !== false;

export default gameConfigsSlice.reducer;
