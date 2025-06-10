import React, { useState } from "react";
import { Plane, Hotel, Search } from "lucide-react";

const FlightSearch: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"flights" | "hotels">("flights");

  return (
    <div className="w-full bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Compare and book flights <br className="hidden md:block" /> with ease
        </h1>
        <p className="text-gray-500 mt-4 text-base sm:text-lg">
          Search hundreds of travel sites at once to find the best deals
        </p>
      </div>

      {/* Card form */}
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl mx-auto p-4 sm:p-6 md:p-8">
        {/* Tabs */}
        <div className="flex mb-6 gap-2 justify-center flex-wrap">
          <button
            onClick={() => setActiveTab("flights")}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition ${
              activeTab === "flights"
                ? "bg-gradient-to-r from-purple-500 to-blue-400 text-white shadow-[0_0_12px_rgba(99,102,241,0.6)]"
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
                ? "bg-gradient-to-r from-purple-500 to-blue-400 text-white shadow-[0_0_12px_rgba(99,102,241,0.6)]"
                : "bg-gray-100 text-black"
            }`}
          >
            <Hotel className="w-4 h-4" />
            Hotels
          </button>
        </div>

        {/* Flights Form */}
        {activeTab === "flights" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 gap-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">From</label>
              <input
                type="text"
                placeholder="Departure city or airport"
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">To</label>
              <input
                type="text"
                placeholder="Destination city or airport"
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Departure
              </label>
              <input
                type="date"
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Return</label>
              <input
                type="date"
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Passengers
              </label>
              <select className="w-full border rounded px-4 py-2 text-sm">
                <option>1 adult</option>
                <option>2 adults</option>
                <option>3 adults</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-400 text-white py-3 rounded-full text-base font-semibold shadow-[0_0_12px_rgba(99,102,241,0.6)] hover:brightness-110 transition">
                <Search className="w-4 h-4" />
                Search flights
              </button>
            </div>
          </div>
        )}

        {/* Hotels Form */}
        {activeTab === "hotels" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 gap-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">
                Destination
              </label>
              <input
                type="text"
                placeholder="Where are you going?"
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Guests</label>
              <select className="w-full border rounded px-4 py-2 text-sm">
                <option>2 guests, 1 room</option>
                <option>1 guest, 1 room</option>
                <option>3 guests, 2 rooms</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Check-in</label>
              <input
                type="date"
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Check-out
              </label>
              <input
                type="date"
                className="w-full border rounded px-4 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-400 text-white py-3 rounded-full text-base font-semibold shadow-[0_0_12px_rgba(99,102,241,0.6)] hover:brightness-110 transition">
                <Search className="w-4 h-4" />
                Search hotels
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightSearch;
