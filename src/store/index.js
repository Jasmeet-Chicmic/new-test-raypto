import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import storage from "redux-persist/lib/storage";
import { persistStore, persistReducer } from "redux-persist";
import uiReducer from "./slices/uiSlice";
import searchReducer from "./slices/searchSlice";
import authReducer from "./slices/authSlice";
import loaderReducer from "./slices/loaderSlice";
import walletReducer from "./slices/walletSlice";
import gameSettingsReducer from "./slices/gameSettingsSlice";
import gameConfigsReducer from "./slices/gameConfigsSlice";
import { baseApi } from "./api/baseApi";

const rootReducer = combineReducers({
    ui: uiReducer,
    search: searchReducer,
    auth: authReducer,
    loader: loaderReducer,
    wallet: walletReducer,
    gameSettings: gameSettingsReducer,
    gameConfigs: gameConfigsReducer,
    [baseApi.reducerPath]: baseApi.reducer,
});

const persistConfig = {
    key: "root",
    storage,
    whitelist: ["auth", "wallet"],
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
