import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { Hotel } from "@/types/hotel/hotel.type";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface Props {
  hotels: Hotel[];
}

export const HotelMap = ({ hotels }: Props) => {
  const centerHotel = hotels.find(
    (h) => h.latitude !== undefined && h.longitude !== undefined
  );

  if (!centerHotel) {
    return <p className="text-center mt-4">No location data available</p>;
  }

  const centerLat = centerHotel.latitude;
  const centerLng = centerHotel.longitude;

  if (centerLat === undefined || centerLng === undefined) {
    return (
      <p className="text-center mt-4">No valid center coordinates found</p>
    );
  }

  return (
    <MapContainer
      center={[centerLat, centerLng]}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {hotels.map((hotel, idx) => {
        const markerLat = hotel.latitude;
        const markerLng = hotel.longitude;

        if (markerLat !== undefined && markerLng !== undefined) {
          return (
            <Marker key={hotel.id || idx} position={[markerLat, markerLng]}>
              <Popup>
                <b>{hotel.name}</b>
                <br /> {}
                {hotel.offers[0]?.basePrice} {hotel.offers[0]?.price}
              </Popup>
            </Marker>
          );
        }
        return null;
      })}
    </MapContainer>
  );
};
