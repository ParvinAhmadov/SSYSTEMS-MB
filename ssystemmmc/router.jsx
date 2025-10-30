import { createBrowserRouter } from "react-router-dom";
import ServicePage from "./src/pages/Service/Service";
import Layout from "./src/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "service",
        element: <ServicePage />,
      },
    ],
  },
]);
