import { createBrowserRouter } from "react-router";
import App from "@/App";
import { HomePage } from "@/app/pages/home-page";
import SupportPage from "../pages/support-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "support", element: <SupportPage /> },
    ],
  },
]);
