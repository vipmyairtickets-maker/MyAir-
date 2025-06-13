import React, { useEffect, useState } from "react";
import { Plane, Hotel, Search } from "lucide-react";
import Button from "@/components/button";
import { useDebounce } from "use-debounce";
import { useGetLocationsQuery } from "@/app/api/amadeusApi";
import type { LocationSuggestion } from "@/types/amadeus.type";

const FlightSearch: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"flights" | "hotels">("flights");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [travelClass, setTravelClass] = useState("Economy");
  const [tripType, setTripType] = useState<"round" | "oneway">("round");

  const [debouncedFrom] = useDebounce(from, 400);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);

  const { data } = useGetLocationsQuery(debouncedFrom, {
    skip: !debouncedFrom,
  });

  useEffect(() => {
    if (data) {
      setSuggestions(data.data);
    }
  }, [data]);

  function handleSearch(): void {}

  return (
    <div className="w-full bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Compare and book flights <br className="hidden md:block" /> with ease
        </h1>
        <p className="text-gray-500 mt-4 text-base sm:text-lg">
          Search hundreds of travel sites at once to find the best deals
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl mx-auto p-4 sm:p-6 md:p-8">
        <div className="flex mb-6 gap-2 justify-center flex-wrap">
          <button
            onClick={() => setActiveTab("flights")}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition ${
              activeTab === "flights"
                ? "bg-gradient-to-r from-purple-500 to-blue-400 text-white shadow"
                : "bg-gray-100 text-black"
            }`}
          >
            <Plane className="w-4 h-4" />
            Flights
          </button>
          <button
            onClick={() => setActiveTab("hotels")}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition ${
              activeTab === "hotels"
                ? "bg-gradient-to-r from-purple-500 to-blue-400 text-white shadow"
                : "bg-gray-100 text-black"
            }`}
          >
            <Hotel className="w-4 h-4" />
            Hotels
          </button>
        </div>

        {activeTab === "flights" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 gap-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">From</label>
              <input
                type="text"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="City or airport"
                className="w-full border rounded px-4 py-2 text-sm"
              />
              {suggestions.length > 0 && (
                <ul className="mt-2 border rounded shadow text-sm">
                  {suggestions.map((s) => (
                    <li
                      key={s.iataCode}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {s.name} ({s.iataCode})
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">To</label>
              <input
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="City or airport"
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Departure
              </label>

              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            {tripType === "round" && (
              <div>
                <label className="block text-sm font-medium mb-1">Return</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full border rounded px-4 py-2 text-sm"
                />
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Trip Type
              </label>

              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    value="round"
                    checked={tripType === "round"}
                    onChange={() => setTripType("round")}
                  />
                  Round trip
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    value="oneway"
                    checked={tripType === "oneway"}
                    onChange={() => setTripType("oneway")}
                  />
                  One way
                </label>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Passengers
              </label>

              <input
                type="number"
                min={1}
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1">Class</label>
              <select
                value={travelClass}
                onChange={(e) => setTravelClass(e.target.value)}
                className="w-full border rounded px-4 py-2 text-sm"
              >
                <option>Economy</option>
                <option>Premium Economy</option>
                <option>Business</option>
                <option>First Class</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <Button onClick={handleSearch}>
                <Search className="w-4 h-4" />
                Search flights
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightSearch;
