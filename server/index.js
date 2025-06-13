const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const AMADEUS_AUTH_URL = "https://test.api.amadeus.com/v1/security/oauth2/token";
const AMADEUS_FLIGHT_URL = "https://test.api.amadeus.com/v2/shopping/flight-offers";
const AMADEUS_LOCATION_URL = "https://test.api.amadeus.com/v1/reference-data/locations";

// Получение токена
let accessToken = null;

const fetchToken = async () => {
  try {
    const res = await axios.post(
      AMADEUS_AUTH_URL,
      new URLSearchParams({
        grant_type: "client_credentials",
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    accessToken = res.data.access_token;
    console.log("✅ Access token received");
  } catch (error) {
    console.error("❌ Failed to get token", error.response?.data || error.message);
  }
};

// Получение IATA-кода по названию города
app.get("/api/locations", async (req, res) => {
  const { keyword } = req.query;

  try {
    if (!accessToken) {
      await fetchToken();
    }

    const response = await axios.get(AMADEUS_LOCATION_URL, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params: {
        subType: "CITY,AIRPORT",
        keyword,
      },
    });

    res.json(response.data);
  } catch (err) {
    console.error("❌ Failed to fetch location code:", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to fetch location code" });
  }
});

// Поиск рейсов
app.post("/api/flights", async (req, res) => {
  const {
    origin,
    destination,
    departureDate,
    returnDate,
    adults,
    travelClass,
  } = req.body;

  if (!accessToken) {
    await fetchToken();
  }

  try {
    const response = await axios.get(AMADEUS_FLIGHT_URL, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params: {
        originLocationCode: origin,
        destinationLocationCode: destination,
        departureDate,
        returnDate,
        adults,
        travelClass,
        currencyCode: "USD",
        max: 10,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error("🔥 Error fetching flight data:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch flight data" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
