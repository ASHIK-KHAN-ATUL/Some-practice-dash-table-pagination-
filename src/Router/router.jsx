import React from "react";
import HomeLayouts from "../Layouts/HomeLayouts";
import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home/Home";
import Users from "../Pages/Users/Users";
import About from "../Pages/About/About";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayouts></HomeLayouts>,
    children: [
      { path: "/", element: <Home></Home> },
      { path: "/users", element: <Users></Users> },
      { path: "/about", element: <About></About> },
    ],
  },
]);

export default router;
