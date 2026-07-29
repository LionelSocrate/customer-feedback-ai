import { configureStore, combineReducers } from "@reduxjs/toolkit";
import themeReducer from "../features/theme/themeSlice";

import { persistReducer, persistStore } from "redux-persist";

const storage = {
  getItem: (key: string): Promise<string | null> => {
    return Promise.resolve(localStorage.getItem(key));
  },

  setItem: (key: string, value: string): Promise<void> => {
    localStorage.setItem(key, value);
    return Promise.resolve();
  },

  removeItem: (key: string): Promise<void> => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
};

// Reducers
const rootReducer = combineReducers({
  theme: themeReducer,
});

// Configuration persist
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["theme"],
};

// Reducer persisté
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Store
export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// Persistor
export const persistor = persistStore(store);

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
