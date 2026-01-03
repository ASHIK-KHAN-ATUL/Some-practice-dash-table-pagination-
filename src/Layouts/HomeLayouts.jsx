import React from "react";
import { Outlet } from "react-router-dom";

const HomeLayouts = () => {
  return (
    <div className="bg-indigo-50 min-h-svh text-black">
      <Outlet></Outlet>
    </div>
  );
};

export default HomeLayouts;
