import type { AmadeusLocationResponse } from "@/types/amadeus.type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const amadeusApi = createApi({
  reducerPath: "amdeusApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000/amadeus/" }),
  endpoints: (build) => ({
    getLocations: build.query<AmadeusLocationResponse, string>({
      query: (keyword) => `locations?keyword=${keyword}`,
    }),
  }),
});

export const { useGetLocationsQuery } = amadeusApi;
