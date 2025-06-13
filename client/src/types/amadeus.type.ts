export type LocationSuggestion = {
  type: "CITY" | "AIRPORT";
  name: string; // "BARCELONA"
  iataCode: string; // "BCN"
  countryName: string; // "SPAIN"
  cityName: string; // "BARCELONA"
  latitude: number;
  longitude: number;
};

export type AmadeusLocationResponse = {
  meta: object;
  data: LocationSuggestion[];
};

