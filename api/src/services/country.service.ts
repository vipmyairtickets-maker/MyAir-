import axios from "axios";

let cachedCountries: any[] = [];

export const getAllCountries = async () => {
  if (cachedCountries.length > 0) {
    return cachedCountries;
  }

  const response = await axios.get(
    "https://restcountries.com/v3.1/all?fields=name,cca2,flags"
  );

  cachedCountries = response.data.map((country: any) => ({
    name: country.name.common,
    code: country.cca2,
    flag: country.flags?.png || country.flag,
  }));

  cachedCountries.sort((a, b) => a.name.localeCompare(b.name));

  return cachedCountries;
};
