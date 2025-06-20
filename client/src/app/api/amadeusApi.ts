import type { LocationResponse } from "@/types/amadeus.type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const amadeusApi = createApi({
  reducerPath: "amdeusApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000/amadeus/" }),
  endpoints: (build) => ({
    getLocations: build.query<
      LocationResponse,
      { keyword: string; subType?: string }
    >({
      query: ({ keyword, subType }) =>
        `locations?keyword=${keyword}${subType ? `&subType=${subType}` : ""}`,
    }),
  }),
});

export const { useGetLocationsQuery } = amadeusApi;
