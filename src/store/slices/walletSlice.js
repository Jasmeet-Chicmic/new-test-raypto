import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profiles: {},
};

const walletSlice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    setWalletProfile(state, action) {
      const { address, profile } = action.payload || {};
      if (!address) return;
      state.profiles[address.toLowerCase()] = {
        ...(profile ?? {}),
      };
    },
    clearWalletProfile(state, action) {
      const { address } = action.payload || {};
      if (address) {
        delete state.profiles[address.toLowerCase()];
      } else {
        state.profiles = {};
      }
    },
  },
});

export const { setWalletProfile, clearWalletProfile } = walletSlice.actions;

export default walletSlice.reducer;

