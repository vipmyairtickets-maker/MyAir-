// MyAir1/api/src/lib/amadeus.client.js

import { getAmadeusAccessToken } from "../services/amadeus.service";
import axios from "axios";

export const amadeusClient = axios.create({
  baseURL: "https://api.amadeus.com",
});

let interceptorsRegistered = false;

if (!interceptorsRegistered) {
  amadeusClient.interceptors.request.use(async (config) => {
    try {
      const token = await getAmadeusAccessToken();
      config.headers.Authorization = `Bearer ${token}`;
      console.log("✅ Interceptor: Authorization header set for URL:", config.url, "Token prefix:", config.headers.Authorization.substring(0, 30) + "...");
    } catch (error) {
      console.error("❌ Interceptor: Ошибка при получении Amadeus Access Token:", error);
      return Promise.reject(error);
    }
    return config;
  });

  amadeusClient.interceptors.request.use((config) => {
    console.log("📤 Request to Amadeus:");
    console.log("➡️ URL:", config.url);
    console.log("➡️ Params:", config.params);
    console.log("➡️ Headers:", config.headers);
    return config;
  });

  amadeusClient.interceptors.response.use(
    (response) => {
      console.log("✅ Response from Amadeus (Status:", response.status, "):", response.config.url);
      return response;
    },
    (error) => {
      console.error("❌ Error response from Amadeus:", error.response?.status, error.response?.data || error.message);
      return Promise.reject(error);
    }
  );

  interceptorsRegistered = true;
}
