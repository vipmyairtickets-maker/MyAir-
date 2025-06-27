import { hotelPhotoValidation } from "@src/validations/google.place.scheme";
import axios from "axios";
import z from "zod";

interface GooglePlacePhoto {
  photo_reference: string;
  height: number;
  width: number;
  html_attributions: string[];
}

interface GooglePlaceCandidate {
  place_id: string;
  rating?: number;
  photos?: GooglePlacePhoto[];
}

interface GooglePlaceFindPlaceResponse {
  candidates: GooglePlaceCandidate[];
  status: string;
}

const googlePlaceCache = new Map<
  string,
  { imageUrl?: string; googleRating?: number }
>();

export const enrichHotelWithGoogleData = async ({
  hotelName,
  cityName,
}: z.infer<typeof hotelPhotoValidation>) => {
  const cacheKey = `${hotelName}_${cityName || ""}`.toLowerCase().trim();

  const cached = googlePlaceCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const response = await axios.get<GooglePlaceFindPlaceResponse>(
      "https://maps.googleapis.com/maps/api/place/findplacefromtext/json",
      {
        params: {
          input: `${hotelName}, ${cityName || ""}`,
          inputtype: "textquery",
          fields: "place_id,rating,photos",
          key: process.env.GOOGLE_PLACE_API_KEY,
        },
      }
    );

    const candidate = response.data.candidates?.[0];

    let imageUrl: string | undefined;
    let googleRating: number | undefined;

    if (candidate) {
      googleRating = candidate.rating;

      if (candidate.photos && candidate.photos.length > 0) {
        const photoReference = candidate.photos[0].photo_reference;
        imageUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${photoReference}&key=${process.env.GOOGLE_PLACE_API_KEY}`;
      }
    }

    googlePlaceCache.set(cacheKey, { imageUrl, googleRating });

    const enriched = { imageUrl, googleRating };
    googlePlaceCache.set(cacheKey, enriched);

    return enriched;
  } catch (error: any) {
    console.error(
      `[GooglePlacesService] Error fetching Google Place data for "${hotelName}":`,
      error.response ? error.response.data : error.message
    );
    return {};
  }
};
