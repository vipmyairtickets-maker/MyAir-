import { createBrowserRouter } from "react-router-dom";

import App from "@/App";
import { HomePage } from "@/app/pages/home-page";
import SupportPage from "@/app/pages/support-page";
import PrivacyPolicy from "@/app/pages/info-pages/privacy-policy";
import TermsOfService from "@/app/pages/info-pages/terms-of-service";
import RefundPolicy from "@/app/pages/info-pages/refund-policy";
import AboutUs from "@/app/pages/info-pages/about-us";
import PriorityBoarding from "@/app/pages/info-pages/priority-boarding";
import FlightResults from "@/app/pages/flight-results";
import HotelResults from "@/app/pages/hotel-results";
import CountryList from "@/app/pages/country-list";
import CityList from "@/app/pages/city-list";
import HotelDetails from "@/app/pages/hotel-details";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about-us", element: <AboutUs /> },
      { path: "support", element: <SupportPage /> },
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "terms", element: <TermsOfService /> },
      { path: "refund-policy", element: <RefundPolicy /> },
      { path: "priority-boarding", element: <PriorityBoarding /> },

      { path: "hotels", element: <HotelResults /> },
      { path: "flights", element: <FlightResults /> },
      { path: "hotels/:offerId", element: <HotelDetails /> },

      { path: "countries", element: <CountryList /> },
      { path: "cities/:countryCode", element: <CityList /> },
    ],
  },
]);
