import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { amadeusApi } from "@/app/api/amadeusApi";
import { flightApi } from "@/app/api/flightApi";
import { hotelApi } from "./api/hotelApi";
import { geoApi } from "./api/geoApi";
import { unsplashApi } from "./api/unsplashApi";
import flightSearchReducer from "./slices/flight-search.slice";
import hotelSearchReducer from "./slices/hotel-search.slice";
import authReducer from "./slices/auth.slice";
import { authApi } from "./api/authApi";

export const store = configureStore({
  reducer: {
    flightSearch: flightSearchReducer,
    hotelSearch: hotelSearchReducer,
    auth: authReducer,
    [amadeusApi.reducerPath]: amadeusApi.reducer,
    [flightApi.reducerPath]: flightApi.reducer,
    [hotelApi.reducerPath]: hotelApi.reducer,
    [geoApi.reducerPath]: geoApi.reducer,
    [unsplashApi.reducerPath]: unsplashApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(amadeusApi.middleware)
      .concat(flightApi.middleware)
      .concat(hotelApi.middleware)
      .concat(geoApi.middleware)
      .concat(authApi.middleware)
      .concat(unsplashApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
