import { getAmadeusAccessToken } from "@src/services/amadeus.service";
import axios from "axios";

export const amadeusClient = axios.create({
  baseURL: "https://test.api.amadeus.com",
});

amadeusClient.interceptors.request.use(async (config) => {
  const token = await getAmadeusAccessToken();
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});
