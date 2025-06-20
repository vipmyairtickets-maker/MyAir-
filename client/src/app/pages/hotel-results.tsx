import { useLocation } from "react-router-dom";
import { useMemo } from "react";
import { useGetHotelOffersQuery } from "@/app/api/hotelApi";

const HotelResults = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const queryParams = useMemo(
    () => ({
      cityCode: searchParams.get("cityCode") || "",
      checkInDate: searchParams.get("checkInDate") || "",
      checkOutDate: searchParams.get("checkOutDate") || "",
      roomQuantity: Number(searchParams.get("roomQuantity") || "1"),
      adults: Number(searchParams.get("adults") || "1"),
    }),
    [location.search]
  );

  const { data, error, isLoading } = useGetHotelOffersQuery(queryParams, {
    skip:
      !queryParams.cityCode ||
      !queryParams.checkInDate ||
      !queryParams.checkOutDate,
  });

  const hotels = data?.data || [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-gray-800">
      <div className="bg-white p-6 rounded-2xl shadow-md mb-6 text-center">
        <h2 className="text-2xl font-bold text-purple-700 mb-2">
          Hotels in {queryParams.cityCode}
        </h2>
        <p>
          {new Date(queryParams.checkInDate).toLocaleDateString()} —{" "}
          {new Date(queryParams.checkOutDate).toLocaleDateString()}
        </p>
        <p>
          Rooms: {queryParams.roomQuantity}, Adults: {queryParams.adults}
        </p>
      </div>

      {isLoading && <p className="text-center">Loading...</p>}
      {error && (
        <p className="text-center text-red-500">
          {(error as any)?.data?.message || "Failed to load hotels"}
        </p>
      )}

      {hotels.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {hotels.map((hotel, idx) => (
            <div
              key={idx}
              className="bg-white p-6 shadow-lg rounded-2xl border border-gray-200"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                {hotel.hotel.name}
              </h3>
              <p className="text-sm text-gray-500 mb-1">
                {hotel.hotel.cityCode}
              </p>
            </div>
          ))}
        </div>
      ) : (
        !isLoading && (
          <p className="text-center text-gray-500">No hotels found.</p>
        )
      )}
    </div>
  );
};

export default HotelResults;
