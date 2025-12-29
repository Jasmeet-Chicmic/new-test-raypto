import {createSlice} from "@reduxjs/toolkit";

const initialState = {
 token: null,
 tempToken: null,
 is2FAEnabled: false,
};

const authSlice = createSlice({
 name: "auth",
 initialState,
 reducers: {
  setAuthToken(state, action) {
   state.token = action.payload;
   state.tempToken = null;
  },
  setTempToken(state, action) {
   state.tempToken = action.payload;
  },
  clearAuthToken(state) {
   state.token = null;
   state.tempToken = null;
  },
  set2FAEnabled(state, action) {
   state.is2FAEnabled = action.payload;
  },
  // Full reset on logout
  resetAuthState(state) {
   state.token = null;
   state.tempToken = null;
   state.is2FAEnabled = false;
  },
 },
});

export const {
 setAuthToken,
 setTempToken,
 clearAuthToken,
 set2FAEnabled,
 resetAuthState,
} = authSlice.actions;

export default authSlice.reducer;
