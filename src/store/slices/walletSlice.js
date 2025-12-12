import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profiles: {},
  balance: {
    totalBalance: 0,
    withdrawableBalance: 0,
    nonWithdrawableBalance: 0,
  },
  // Multi-currency wallet balances: { [currencyId]: { totalBalance, withdrawableBalance, nonWithdrawableBalance } }
  walletDetails: {},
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
    // Update specific currency balance
    updateCurrencyBalance(state, action) {
      const { currency, totalBalance, withdrawableBalance, nonWithdrawableBalance } = action.payload || {};
      if (!currency) return;
      
      state.walletDetails[currency] = {
        totalBalance: totalBalance ?? state.walletDetails[currency]?.totalBalance ?? 0,
        withdrawableBalance: withdrawableBalance ?? state.walletDetails[currency]?.withdrawableBalance ?? 0,
        nonWithdrawableBalance: nonWithdrawableBalance ?? state.walletDetails[currency]?.nonWithdrawableBalance ?? 0,
      };
    },
    // Set all wallet details from profile data
    setWalletDetails(state, action) {
      const walletDetailsArray = action.payload || [];
      state.walletDetails = {};
      walletDetailsArray.forEach(detail => {
        if (detail.currency) {
          state.walletDetails[detail.currency] = {
            totalBalance: detail.totalBalance ?? 0,
            withdrawableBalance: detail.withdrawableBalance ?? detail.totalBalance ?? 0,
            nonWithdrawableBalance: detail.nonWithdrawableBalance ?? 0,
          };
        }
      });
    },
    clearWalletDetails(state) {
      state.walletDetails = {};
    },
  },
});

export const { 
  setWalletProfile, 
  clearWalletProfile, 
  setWalletBalance, 
  clearWalletBalance,
  updateCurrencyBalance,
  setWalletDetails,
  clearWalletDetails,
} = walletSlice.actions;

export default walletSlice.reducer;
