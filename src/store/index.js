import {combineReducers, configureStore} from "@reduxjs/toolkit";
import {setupListeners} from "@reduxjs/toolkit/query";
import storage from "redux-persist/lib/storage";
import {persistStore, persistReducer, createTransform} from "redux-persist";
import uiReducer from "./slices/uiSlice";
import searchReducer from "./slices/searchSlice";
import authReducer from "./slices/authSlice";
import loaderReducer from "./slices/loaderSlice";
import walletReducer from "./slices/walletSlice";
import gameSettingsReducer from "./slices/gameSettingsSlice";
import {baseApi} from "./api/baseApi";

const rootReducer = combineReducers({
 ui: uiReducer,
 search: searchReducer,
 auth: authReducer,
 loader: loaderReducer,
 wallet: walletReducer,
 gameSettings: gameSettingsReducer,
 [baseApi.reducerPath]: baseApi.reducer,
});

// Transform to exclude tempToken from auth slice persistence
const authTransform = createTransform(
 // Transform state on its way to being serialized and persisted
 (inboundState) => {
  const {tempToken, ...rest} = inboundState;
  return rest;
 },
 // Transform state being rehydrated
 (outboundState) => ({
  ...outboundState,
  tempToken: null,
 }),
 {whitelist: ["auth"]}
);

const persistConfig = {
 key: "root",
 storage,
 whitelist: ["auth", "wallet"],
 transforms: [authTransform],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
 reducer: persistedReducer,
 middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware({
   serializableCheck: {
    ignoredActions: [
     "persist/PERSIST",
     "persist/REHYDRATE",
     "persist/FLUSH",
     "persist/PAUSE",
     "persist/PURGE",
     "persist/REGISTER",
    ],
   },
  }).concat(baseApi.middleware),
 devTools: import.meta.env.DEV,
});

setupListeners(store.dispatch);

export const persistor = persistStore(store);
export const AppDispatch = store.dispatch;
