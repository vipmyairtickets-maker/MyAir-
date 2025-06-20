import { useLocation } from "react-router-dom";
import { useMemo, useState } from "react";
import { useGetFlightOffersQuery } from "@/app/api/flightApi";
import { FlightSearchForm } from "@/components/forms/flight-search-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronDown, ChevronUp, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { FlightCard } from "@/components/flight-card";
import { SortBox } from "@/components/sort-box";
const FlightResults = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const queryParams = useMemo(() => {
    const adults = Number(searchParams.get("adults") || "1");
    const children = searchParams.get("children");
    const returnDate = searchParams.get("returnDate");

    return {
      originLocationCode: searchParams.get("origin") || "",
      destinationLocationCode: searchParams.get("destination") || "",
      departureDate: searchParams.get("departureDate") || "",
      returnDate: returnDate || undefined,
      adults,
      infants: searchParams.get("infants")
        ? Number(searchParams.get("infants"))
        : undefined,
      children: children ? Number(children) : undefined,
      travelClass:
        (searchParams.get("travelClass")?.toUpperCase() as
          | "ECONOMY"
          | "PREMIUM_ECONOMY"
          | "BUSINESS"
          | "FIRST") || "ECONOMY",
    };
  }, [location.search]);

  const { data, error, isFetching } = useGetFlightOffersQuery(queryParams, {
    skip:
      !queryParams.originLocationCode || !queryParams.destinationLocationCode,
  });

  const [filtersExpanded, setFiltersExpanded] = useState(true);

  const flights = data?.data || [];

  const [filters, setFilters] = useState({
    departureTime: "",
    transfers: "",
    carrier: "",
  });

  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [durationRange, setDurationRange] = useState([0, 24]);

  const [sortBy, setSortBy] = useState("price");

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const sortOptions = [
    { value: "price", label: "Price (lowest first)" },
    { value: "duration", label: "Duration (shortest first)" },
    { value: "departure", label: "Departure (earliest first)" },
    { value: "arrival", label: "Arrival (earliest first)" },
  ];

  const filteredFlights = flights.filter((flight) => {
    const segment = flight.itineraries[0]?.segments[0];

    if (filters.departureTime) {
      const hour = new Date(segment?.departure.at).getHours();
      if (
        (filters.departureTime === "morning" && (hour < 6 || hour >= 12)) ||
        (filters.departureTime === "afternoon" && (hour < 12 || hour >= 18)) ||
        (filters.departureTime === "evening" && hour < 18)
      ) {
        return false;
      }
    }

    if (
      filters.transfers === "1stop" &&
      flight.itineraries[0]?.segments.length !== 2
    ) {
      return false;
    }

    if (
      filters.carrier &&
      !flight.validatingAirlineCodes.includes(filters.carrier)
    ) {
      return false;
    }

    return true;
  });

  const parseDuration = (durationStr?: string) => {
    if (!durationStr) return Infinity;
    const match = durationStr.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
    const hours = match?.[1] ? parseInt(match[1], 10) : 0;
    const minutes = match?.[2] ? parseInt(match[2], 10) : 0;
    return hours * 60 + minutes;
  };

  const sortedFlights = useMemo(() => {
    const sorted = [...filteredFlights];
    switch (sortBy) {
      case "price":
        return sorted.sort(
          (a, b) => Number(a.price.total) - Number(b.price.total)
        );
      case "duration":
        return sorted.sort((a, b) => {
          const durA = parseDuration(a.itineraries[0]?.duration);
          const durB = parseDuration(b.itineraries[0]?.duration);
          return durA - durB;
        });
      case "departure":
        return sorted.sort((a, b) => {
          const timeA = new Date(
            a.itineraries[0]?.segments[0]?.departure.at
          ).getTime();
          const timeB = new Date(
            b.itineraries[0]?.segments[0]?.departure.at
          ).getTime();
          return timeA - timeB;
        });
      case "arrival":
        return sorted.sort((a, b) => {
          const lastSegA = a.itineraries[0]?.segments.slice(-1)[0];
          const lastSegB = b.itineraries[0]?.segments.slice(-1)[0];
          const timeA = new Date(lastSegA?.arrival.at).getTime();
          const timeB = new Date(lastSegB?.arrival.at).getTime();
          return timeA - timeB;
        });
      default:
        return sorted;
    }
  }, [filteredFlights, sortBy]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800">
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger className="bg-purple-50 border border-purple-300 rounded-lg px-6 py-4 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full text-sm sm:text-base text-purple-800">
              <div className="font-semibold">
                {queryParams.originLocationCode} →{" "}
                {queryParams.destinationLocationCode}
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-4 mt-2 sm:mt-0 text-gray-700">
                <div>
                  {new Date(queryParams.departureDate).toLocaleDateString()}
                  {queryParams.returnDate &&
                    ` – ${new Date(
                      queryParams.returnDate
                    ).toLocaleDateString()}`}
                </div>
                <div>
                  {queryParams.adults} adult
                  {queryParams.adults !== 1 ? "s" : ""}
                  {queryParams.children
                    ? `, ${queryParams.children} child${
                        queryParams.children !== 1 ? "ren" : ""
                      }`
                    : ""}
                  {queryParams.infants
                    ? `, ${queryParams.infants} infant${
                        queryParams.infants !== 1 ? "s" : ""
                      }`
                    : ""}
                </div>
                <div>{queryParams.travelClass}</div>
              </div>
            </div>
          </AccordionTrigger>

          <AccordionContent>
            <FlightSearchForm />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="container mx-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border shadow-sm p-4 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 " />
                  <h2 className="font-semibold text-lg">Filters</h2>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFiltersExpanded(!filtersExpanded)}
                >
                  {filtersExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {filtersExpanded && (
                <div className="space-y-6">
                  {/* Price Filter */}
                  <div>
                    <h3 className="font-medium mb-3">Price</h3>
                    <div className="space-y-4">
                      <Slider
                        defaultValue={[0, 1000]}
                        max={1000}
                        step={10}
                        value={priceRange}
                        onValueChange={setPriceRange}
                        className="py-4"
                      />
                      <div className="flex items-center justify-between text-sm ">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Duration Filter */}
                  <div>
                    <h3 className="font-medium mb-3">Duration</h3>
                    <div className="space-y-4">
                      <Slider
                        defaultValue={[0, 24]}
                        max={24}
                        step={1}
                        value={durationRange}
                        onValueChange={setDurationRange}
                        className="py-4"
                      />
                      <div className="flex items-center justify-between text-sm">
                        <span>{durationRange[0]}h</span>
                        <span>{durationRange[1]}h</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Stops Filter */}
                  <div>
                    <h3 className="font-medium mb-3">Stops</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="direct" />
                        <label
                          htmlFor="direct"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Direct
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="1-stop" />
                        <label
                          htmlFor="1-stop"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          1 stop
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="2-stops" />
                        <label
                          htmlFor="2-stops"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          2+ stops
                        </label>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Airlines Filter */}
                  <div>
                    <h3 className="font-medium mb-3">Airlines</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="ba" />
                        <label
                          htmlFor="ba"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          British Airways
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="af" />
                        <label
                          htmlFor="af"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Air France
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="lh" />
                        <label
                          htmlFor="lh"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Lufthansa
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="ezy" />
                        <label
                          htmlFor="ezy"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          EasyJet
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="kl" />
                        <label
                          htmlFor="kl"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          KLM
                        </label>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Times Filter */}
                  <div>
                    <h3 className="font-medium mb-3">Departure time</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="early-morning" />
                        <label
                          htmlFor="early-morning"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Early morning (12am - 6am)
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="morning" />
                        <label
                          htmlFor="morning"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Morning (6am - 12pm)
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="afternoon" />
                        <label
                          htmlFor="afternoon"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Afternoon (12pm - 6pm)
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="evening" />
                        <label
                          htmlFor="evening"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Evening (6pm - 12am)
                        </label>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full mt-4 bg-purple-600 hover:bg-purple-700">
                    Apply filters
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg border shadow-sm p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-gray-500">
                    <span className="font-semibold text-gray-900">
                      {flights.length}
                    </span>{" "}
                    results found
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Sort by:</span>
                  <SortBox
                    options={sortOptions}
                    value={sortBy}
                    onChange={setSortBy}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {isFetching && <p className="text-center">Loading...</p>}
              {error && (
                <p className="text-center text-red-500">
                  {(error as any)?.data?.message ||
                    "Failed to load flight data"}
                </p>
              )}

              {!isFetching && !error && filteredFlights.length === 0 && (
                <p className="text-center text-gray-500">
                  No flights found for selected filters.
                </p>
              )}
              {sortedFlights.map((flight, index) => (
                <FlightCard key={index} data={flight} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightResults;
