import { useNavigate } from "react-router";
import { useGetCountriesQuery } from "@/app/api/geodbApi";

const CountryList = () => {
  const navigate = useNavigate();
  const { data: countries, isFetching, isError } = useGetCountriesQuery();

  if (isFetching) return <div>Loading...</div>;
  if (isError || !countries) return <div>Error loading countries.</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Select a Country</h1>
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {countries.data.map((country) => (
          <li
            key={country.code}
            onClick={() => navigate(`/cities/${country.code}`)}
            className="cursor-pointer border p-3 rounded hover:bg-gray-100"
          >
            <img
              src={country.flag}
              alt={country.name}
              className="w-6 inline mr-2"
            />
            {country.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CountryList;
