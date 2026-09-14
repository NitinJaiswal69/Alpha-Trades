import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "../landing_page/home/Home";
import Signup from "../landing_page/signup/Signup";
import About from "../landing_page/about/About";
import Product from "../landing_page/product/Product";
import Pricing from "../landing_page/pricing/Pricing";
import Support from "../landing_page/support/Support";
import NotFound from "../landing_page/NotFound";
import Login from "../landing_page/auth/Login";
import { VerifyLoginOtp, VerifySignupOtp } from "../landing_page/auth/VerifyOtp";

const router = createBrowserRouter([
  {
      path:"/",
    element: <MainLayout />,
    children: [
      {
        index:true,
      
        element: <Home />,
      },
      
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/product",
        element: <Product />,
      },
      {
        path: "/pricing",
        element: <Pricing />,
      },
      {
        path: "/support",
        element: <Support />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
   
  },
   {
      path:"/signup",
      element:<Signup/>,
    },
    { path: "/login", element: <Login /> },
    { path: "/verify-signup-otp", element: <VerifySignupOtp /> },
    { path: "/verify-login-otp", element: <VerifyLoginOtp /> },
]);

export default router;
