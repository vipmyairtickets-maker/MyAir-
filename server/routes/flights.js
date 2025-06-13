const express = require("express");
const axios = require("axios");
const router = express.Router();
require("dotenv").config();

let accessToken = null;

// Авторизация в Amadeus
async function getAccessToken() {
  const { data } = await axios.post(
    "https://test.api.amadeus.com/v1/security/oauth2/token",
    new URLSearchParams({
      grant_type: "client_credentials",
      client_id: process.env.AMADEUS_CLIENT_ID,
      client_secret: process.env.AMADEUS_CLIENT_SECRET,
    }),
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );
  return data.access_token;
}

// Обработчик запроса
router.post("/", async (req, res) => {
  const {
    origin,
    destination,
    departureDate,
    returnDate,
    adults,
    travelClass,
  } = req.body;

  try {
    if (!accessToken) {
      accessToken = await getAccessToken();
    }

    const response = await axios.get(
      "https://test.api.amadeus.com/v2/shopping/flight-offers",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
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
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("Amadeus API error:", err?.response?.data || err.message);
    if (err.response?.status === 401) accessToken = null; // сброс токена
    res.status(500).json({ error: "Failed to fetch flight data" });
  }
});

module.exports = router;
