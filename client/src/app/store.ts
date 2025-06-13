import { configureStore } from "@reduxjs/toolkit";
import { amadeusApi } from "./api/amadeusApi";
import { setupListeners } from "@reduxjs/toolkit/query";

export const store = configureStore({
  reducer: {
    [amadeusApi.reducerPath]: amadeusApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(amadeusApi.middleware),
});

setupListeners(store.dispatch);
