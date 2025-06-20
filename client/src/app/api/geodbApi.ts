import type { citiesResponce, CountriesResponce } from "@/types/geo/geo.type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const geodbApi = createApi({
  reducerPath: "geodbApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000/geo/" }),
  endpoints: (build) => ({
    getCities: build.query<citiesResponce, string>({
      query: (countryCode: string) => `cities/${countryCode}`,
    }),
    getCountries: build.query<CountriesResponce, void>({
      query: () => "countries",
    }),
  }),
});

export const { useGetCitiesQuery, useGetCountriesQuery } = geodbApi;
