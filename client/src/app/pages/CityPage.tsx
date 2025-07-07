import React from "react";
import { useParams } from "react-router-dom";

const cityDetails = {
  rome: {
    name: "Rome",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Colosseo_2020.jpg",
    description:
      "Rome is the capital of Italy and a sprawling, cosmopolitan city with nearly 3,000 years of globally influential art, architecture and culture on display. Its ancient ruins, such as the Forum and the Colosseum, evoke the power of the former Roman Empire.",
    culture:
      "Rome's culture is steeped in religion, art, and history. It is a city where past and present coexist in a vivid display of tradition and daily life.",
    cuisine:
      "Famous for pasta dishes like Carbonara and Amatriciana, Rome is a haven for food lovers. Don’t miss the Roman-style pizza and espresso.",
    landmarks: [
      {
        name: "Colosseum",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Colosseo_2020.jpg",
        link: "https://en.wikipedia.org/wiki/Colosseum",
      },
      {
        name: "Pantheon",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Pantheon_in_Rome_2016.jpg",
        link: "https://en.wikipedia.org/wiki/Pantheon,_Rome",
      },
    ],
  },
  paris: {
    name: "Paris",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/af/Tour_Eiffel_Wikimedia_Commons.jpg",
    description:
      "Paris, the capital of France, is famed for its fashion, gastronomy, art and culture. The city’s 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.",
    culture:
      "Paris is a global center for art and fashion. Known for its romantic ambiance and café culture, it blends modernity and heritage seamlessly.",
    cuisine:
      "Croissants, escargots, foie gras, and of course, fine wine and cheese. Paris is paradise for gourmets.",
    landmarks: [
      {
        name: "Eiffel Tower",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/af/Tour_Eiffel_Wikimedia_Commons.jpg",
        link: "https://en.wikipedia.org/wiki/Eiffel_Tower",
      },
      {
        name: "Louvre Museum",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Louvre_Museum_Wikimedia.jpg",
        link: "https://en.wikipedia.org/wiki/Louvre",
      },
    ],
  },
  barcelona: {
    name: "Barcelona",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Sagrada_Familia_2022.jpg",
    description:
      "Barcelona, capital of Catalonia, is an enchanting seaside city with boundless culture, fabled architecture and a world-class drinking and dining scene.",
    culture:
      "Catalan traditions dominate the cultural scene. Festivals like La Mercè reflect the city’s vibrant identity.",
    cuisine:
      "Tapas, seafood paella, and Crema Catalana are some of the must-try dishes in Barcelona.",
    landmarks: [
      {
        name: "Sagrada Familia",
        image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Sagrada_Familia_2022.jpg",
        link: "https://en.wikipedia.org/wiki/Sagrada_Fam%C3%ADlia",
      },
      {
        name: "Park Güell",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Parc_Gu%C3%ABll_Barcelona.jpg",
        link: "https://en.wikipedia.org/wiki/Park_G%C3%BCell",
      },
    ],
  },
  london: {
    name: "London",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Big_Ben_London_Feb_2006.jpg",
    description:
      "London is the capital and largest city of England and the United Kingdom. A 21st-century city with history stretching back to Roman times.",
    culture:
      "A diverse melting pot with vibrant theatre, music, and museum scenes, London balances modern trends with historical landmarks.",
    cuisine:
      "From fish and chips to Michelin-starred restaurants, London offers a wide variety of British and international cuisine.",
    landmarks: [
      {
        name: "Big Ben",
        image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Big_Ben_London_Feb_2006.jpg",
        link: "https://en.wikipedia.org/wiki/Big_Ben",
      },
      {
        name: "Tower Bridge",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Tower_Bridge_London_Feb_2006.jpg",
        link: "https://en.wikipedia.org/wiki/Tower_Bridge",
      },
    ],
  },
  amsterdam: {
    name: "Amsterdam",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/75/Amsterdam_Canals_by_Night.jpg",
    description:
      "Amsterdam is the capital of the Netherlands, known for its artistic heritage, elaborate canal system and narrow houses with gabled facades.",
    culture:
      "Progressive yet traditional, Amsterdam boasts museums, cycling culture and liberal lifestyle.",
    cuisine:
      "Try Dutch pancakes, herring, and stroopwafels while exploring charming street cafés.",
    landmarks: [
      {
        name: "Rijksmuseum",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/00/Rijksmuseum_Amsterdam.jpg",
        link: "https://en.wikipedia.org/wiki/Rijksmuseum",
      },
      {
        name: "Anne Frank House",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Anne_Frank_House.jpg",
        link: "https://en.wikipedia.org/wiki/Anne_Frank_House",
      },
    ],
  },
};

export const CityPage: React.FC = () => {
  const { city } = useParams<{ city: string }>();
  const cityData = cityDetails[city?.toLowerCase() as keyof typeof cityDetails];

  if (!cityData) {
    return <div className="text-center text-2xl text-gray-600 mt-20">City not found.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-5xl font-bold mb-6">{cityData.name}</h1>
      <img
        src={cityData.image}
        alt={cityData.name}
        className="rounded-lg shadow-lg mb-8 w-full max-h-[500px] object-cover"
      />
      <p className="text-lg mb-4 text-gray-700">{cityData.description}</p>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Culture</h2>
        <p className="text-gray-700">{cityData.culture}</p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Cuisine</h2>
        <p className="text-gray-700">{cityData.cuisine}</p>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Main Attractions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cityData.landmarks.map((landmark, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={landmark.image}
                alt={landmark.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{landmark.name}</h3>
                <a
                  href={landmark.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Learn more
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
