import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profiles: {},
  balance: {
    totalBalance: 0,
    withdrawableBalance: 0,
    nonWithdrawableBalance: 0,
  },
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
    setWalletBalance(state, action) {
      const { totalBalance, withdrawableBalance, nonWithdrawableBalance } = action.payload || {};
      state.balance = {
        totalBalance: totalBalance ?? state.balance.totalBalance,
        withdrawableBalance: withdrawableBalance ?? state.balance.withdrawableBalance,
        nonWithdrawableBalance: nonWithdrawableBalance ?? state.balance.nonWithdrawableBalance,
      };
    },
    clearWalletBalance(state) {
      state.balance = {
        totalBalance: 0,
        withdrawableBalance: 0,
        nonWithdrawableBalance: 0,
      };
    },
  },
});

export const { setWalletProfile, clearWalletProfile, setWalletBalance, clearWalletBalance } = walletSlice.actions;

export default walletSlice.reducer;
