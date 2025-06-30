
import { amadeusClient } from "../lib/amadeus.client";
import { locationValidation } from "../validations/amadeus.scheme";
import axios from "axios";
import z from "zod";

type TokenCache = {
  token: string;
  expiresAt: number;
};

let tokenCache: TokenCache | null = null;

const AMADEUS_AUTH_URL = "https://api.amadeus.com/v1/security/oauth2/token";
const AMADEUS_LOCATION_URL =
  "https://api.amadeus.com/v1/reference-data/locations";

function isValidTokenCache(cache: TokenCache | null): cache is TokenCache {
  return cache !== null && cache.expiresAt > Date.now();
}

export const getAmadeusAccessToken = async (): Promise<string> => {
  if (isValidTokenCache(tokenCache)) {
    console.log("Amadeus Access Token: Использование кэшированного токена.");
    return tokenCache.token;
  }

  console.log("Amadeus Access Token: Запрос нового токена...");
  console.log("AMADEUS_CLIENT_ID:", process.env.AMADEUS_CLIENT_ID);
  console.log("AMADEUS_CLIENT_SECRET (первые 4 символа):", process.env.AMADEUS_CLIENT_SECRET?.substring(0, 4) + "..."); 

  try {
    const response = await axios.post(
      AMADEUS_AUTH_URL,
      new URLSearchParams({
        grant_type: "client_credentials",
        client_id: process.env.AMADEUS_CLIENT_ID!,
        client_secret: process.env.AMADEUS_CLIENT_SECRET!,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const { access_token, expires_in } = response.data;

    if (!access_token || !expires_in) {
      console.error("Amadeus Access Token: Ответ не содержит access_token или expires_in.", response.data);
      throw new Error("Не удалось получить access_token или expires_in от Amadeus.");
    }

    tokenCache = {
      token: access_token,
      expiresAt: Date.now() + expires_in * 1000,
    };

    console.log(`Amadeus Access Token: Токен успешно получен. Срок действия: ${expires_in} секунд.`);
    return tokenCache.token;
  } catch (error: any) {
    console.error("Amadeus Access Token: Ошибка при запросе токена:", error.response?.data || error.message);
    throw new Error(`Не удалось получить Amadeus Access Token: ${error.response?.data?.error_description || error.message}`);
  }
};

export const getLocation = async ({
  keyword,
  subType = "CITY,AIRPORT",
  view = "FULL",
  "page[limit]": pageLimit = 10,
  "page[offset]": pageOffset = 0,
  countryCode,
}: z.infer<typeof locationValidation>) => {
  const response = await amadeusClient.get(AMADEUS_LOCATION_URL, {
    params: {
      keyword,
      subType,
      view,
      "page[limit]": pageLimit,
      "page[offset]": pageOffset,
      countryCode,
    },
  });

  return response.data;
};
