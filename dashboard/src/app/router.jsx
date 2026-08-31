import { createBrowserRouter } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Summary from "../pages/Summary";
import Orders from "../pages/Orders";
import Holdings from "../pages/Holdings";
import Positions from "../pages/Positions";
import Funds from "../pages/Funds";
import NotFound from "../pages/NotFound"

const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Summary />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
      {
        path: "holdings",
        element: <Holdings />,
      },
      {
        path: "positions",
        element: <Positions />,
      },
      {
        path: "funds",
        element: <Funds />,
      },
      {
        path : "*",
        element: <NotFound />,
      }
    ],
  },
]);

export default router;