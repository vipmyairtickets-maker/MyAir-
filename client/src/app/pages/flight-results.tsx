
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const FlightResults = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const [flights, setFlights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/flights", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            origin: searchParams.get("origin"),
            destination: searchParams.get("destination"),
            departureDate: searchParams.get("departureDate"),
            returnDate: searchParams.get("returnDate") || undefined,
            adults: Number(searchParams.get("adults")),
            travelClass: searchParams.get("travelClass")?.toUpperCase(),
          }),
        });

        const data = await response.json();
        setFlights(data.data || []);
        setError(data?.error || "");
      } catch (err) {
        setError("Failed to load flight data");
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, [location.search]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Flight Results</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {flights.length > 0 ? (
        <div className="space-y-4">
          {flights.map((flight, index) => (
            <div key={index} className="border p-4 rounded shadow">
              <p className="font-medium">
                Price: {flight.price.total} {flight.price.currency}
              </p>
              <p>
                From: {flight.itineraries[0]?.segments[0]?.departure.iataCode} —{" "}
                To: {flight.itineraries[0]?.segments[0]?.arrival.iataCode}
              </p>
              <p>
                Departure: {flight.itineraries[0]?.segments[0]?.departure.at}
              </p>
              <p>Arrival: {flight.itineraries[0]?.segments[0]?.arrival.at}</p>
            </div>
          ))}
        </div>
      ) : (
        !loading && <p>No flights found.</p>
      )}
    </div>
  );
};

export default FlightResults;
