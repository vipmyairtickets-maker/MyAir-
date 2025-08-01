import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const BASE_URL = "https://places.googleapis.com/v1/places";
const API_KEY = process.env.GOOGLE_API_KEY;
const API_SECRET = process.env.GOOGLE_API_SECRET; // при необходимости

if (!API_KEY) {
  console.warn(
    "WARNING: GOOGLE_API_KEY is not set. Photo functionality will be limited or unavailable."
  );
}

export interface HotelLocation {
  name: string;
  lat: number;
  lng: number;
}

async function fetchJson<T>(
  url: string,
  config: { method?: string; headers?: any; data?: any; params?: any }
): Promise<T> {
  const resp = await axios(url, config);
  return resp.data as T;
}

export async function getPlaceId(
  name: string,
  lat: number,
  lng: number
): Promise<string | null> {
  if (!API_KEY) return null;
  const url = `${BASE_URL}:searchText`;
  const body = { textQuery: `${name} near ${lat},${lng}` };
  const headers = {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": API_KEY,
    "X-Goog-FieldMask": "places.id",
  };

  try {
    const data = await fetchJson<{ places?: { id: string }[] }>(url, {
      method: "POST",
      headers,
      data: body,
    });
    return data.places?.[0]?.id ?? null;
  } catch (err: any) {
    console.error(
      `Error fetching Place ID for ${name}:`,
      err.response?.data?.error?.message || err.message || err
    );
    return null;
  }
}

export async function getPhotoRefs(placeId: string): Promise<string[]> {
  if (!API_KEY) return [];
  const url = `${BASE_URL}/${placeId}`;
  const headers = {
    "X-Goog-Api-Key": API_KEY,
    "X-Goog-FieldMask": "photos.name",
  };

  try {
    const data = await fetchJson<{ photos?: { name: string }[] }>(url, {
      headers,
    });
    return data.photos?.map((p) => p.name) ?? [];
  } catch (err: any) {
    console.error(
      `Error fetching photo references for ${placeId}:`,
      err.response?.data?.error?.message || err.message || err
    );
    return [];
  }
}

export async function getPhotoUrl(ref: string): Promise<string | null> {
  if (!API_KEY) return null;
  const url = `https://places.googleapis.com/v1/${ref}/media`;

  try {
    const resp = await axios.get(url, {
      params: { key: API_KEY, maxWidthPx: 800 },
      maxRedirects: 5,
    });
    return (resp.request.res.responseUrl as string) ?? null;
  } catch (err: any) {
    console.error(
      `Error fetching photo URL for ${ref}:`,
      err.response?.data?.error?.message || err.message || err
    );
    return null;
  }
}

export async function getHotelPhotos(
  hotels: HotelLocation[]
): Promise<Record<string, string[]>> {
  const result: Record<string, string[]> = {};

  await Promise.all(
    hotels.map(async ({ name, lat, lng }) => {
      const id = await getPlaceId(name, lat, lng);
      if (!id) {
        result[name] = [];
        return;
      }
      const refs = await getPhotoRefs(id);
      const urls = (
        await Promise.all(refs.map((r) => getPhotoUrl(r)))
      ).filter((u): u is string => !!u);
      result[name] = urls;
    })
  );

  return result;
}
