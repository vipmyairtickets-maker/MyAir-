import { useParams } from "react-router-dom";
import { useGetCitiesQuery } from "@/app/api/geodbApi";

const CityList = () => {
  const { countryCode } = useParams<{ countryCode: string }>();

  const { data: cities, isFetching } = useGetCitiesQuery(countryCode ?? "", {
    skip: !countryCode,
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        City in country: {countryCode}
      </h1>
      {isFetching ? (
        <p>Loading...</p>
      ) : (
        <ul className="space-y-2">
          {Array.isArray(cities?.data) && cities.data.length > 0 ? (
            cities.data.map((city) => (
              <li
                key={city.id}
                className="bg-gray-100 p-2 rounded shadow hover:bg-gray-200"
              >
                {city.name}
              </li>
            ))
          ) : (
            <p>No cities found.</p>
          )}
        </ul>
      )}
    </div>
  );
};

export default CityList;
