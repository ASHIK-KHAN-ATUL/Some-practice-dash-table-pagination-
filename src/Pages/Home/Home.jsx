import React, { useState } from "react";
import {
  FaHome,
  FaInfoCircle,
  FaServicestack,
  FaAddressBook,
  FaGlobe,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaUser,
  FaMoneyCheckAlt,
  FaHistory,
  FaCog,
  FaChevronDown,
  FaChevronUp,
  FaUserCircle,
  FaIdCard,
} from "react-icons/fa";

import "./Home.css";

import { CiMenuFries } from "react-icons/ci";
import { Link } from "react-router-dom";
import TableOfEM_Data from "../../components/TableOfEM_Data";

const Home = () => {
  const [open, setOpen] = useState(false);
  const [openSettings, setOpenSettings] = useState(false); // submenu toggle

  return (
    <div className="flex min-h-dvh">
      <aside
        className={`sidebar-scroll bg-linear-120 to-blue-950 from-black w-72 text-white p-5 pt-10  fixed xl:static inset-y-0 z-40 transform transition-transform duration-500 ease-in-out overflow-y-scroll max-h-screen
        ${open ? "translate-x-0" : "-translate-x-full"} xl:translate-x-0 `}
      >
        <div className="flex flex-col gap-7">
          <h1 className="text-center text-xl font-bold">Welcome Back!</h1>

          {/* Profile card */}
          <div className="p-3 flex flex-col justify-center bg-gray-900 rounded-lg group">
            <div className="h-20 w-20 mx-auto overflow-hidden border-2 border-sky-200 rounded-2xl">
              <img
                src="https://i.ibb.co.com/kV7hMr5B/1000025025.jpg"
                alt="dash-image"
                className="h-20 w-20 object-cover rounded-2xl  group-hover:scale-125 duration-500"
              />
            </div>

            <div className="text-center flex flex-col gap-3 mt-3">
              <p className="group-hover:font-bold duration-150 group-hover:text-blue-700">
                {new Date().toLocaleDateString("en-Us", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="group-hover:font-bold duration-150 group-hover:text-sky-500">
                Welcome Back Ashik
              </p>
            </div>
          </div>

          {/* Admin Dashboard Links */}
          <div className="bg-gray-900 rounded-lg p-4 flex flex-col gap-2 text-gray-300">
            <a
              href="/all-users"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-800 transition"
            >
              <FaUsers /> All Users
            </a>

            <a
              href="/all-employees"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-800 transition"
            >
              <FaUser /> All Employees
            </a>

            <a
              href="/payment"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-800 transition"
            >
              <FaMoneyCheckAlt /> Payment
            </a>

            <a
              href="/payment-history"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-800 transition"
            >
              <FaHistory /> Payment History
            </a>

            {/* Settings with Submenu */}
            <div>
              <button
                className="flex items-center justify-between w-full p-2 rounded hover:bg-gray-800 transition"
                onClick={() => setOpenSettings(!openSettings)}
              >
                <div className="flex items-center gap-2">
                  <FaCog /> Settings
                </div>
                <div>{openSettings ? <FaChevronUp /> : <FaChevronDown />}</div>
              </button>

              {openSettings && (
                <div className="ml-5 mt-2 flex flex-col gap-2">
                  <a
                    href="/settings/profile"
                    className="flex items-center gap-2 p-2 rounded hover:bg-gray-800 transition"
                  >
                    <FaUserCircle /> My Profile
                  </a>
                  <a
                    href="/settings/account"
                    className="flex items-center gap-2 p-2 rounded hover:bg-gray-800 transition"
                  >
                    <FaIdCard /> Account Settings
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Basic Navigation Links */}
          <div className="bg-gray-900 rounded-lg p-4 flex flex-col gap-4 text-gray-300">
            <a
              href="/"
              className="flex items-center gap-2 hover:text-blue-400 transition"
            >
              <FaHome /> Home
            </a>

            <a
              href="/about"
              className="flex items-center gap-2 hover:text-blue-400 transition"
            >
              <FaInfoCircle /> About
            </a>

            <a
              href="/services"
              className="flex items-center gap-2 hover:text-blue-400 transition"
            >
              <FaServicestack /> Services
            </a>

            <a
              href="/contact"
              className="flex items-center gap-2 hover:text-blue-400 transition"
            >
              <FaAddressBook /> Contact
            </a>
          </div>

          {/* Office / Company Links */}
          <div className="bg-gray-900 rounded-lg p-4 flex justify-around text-gray-300">
            <a
              href="#"
              className="flex flex-col items-center hover:text-sky-400 transition"
            >
              <FaGlobe size={20} />
              <span className="text-xs mt-1">Website</span>
            </a>

            <a
              href="mailto:info@office.com"
              className="flex flex-col items-center hover:text-sky-400 transition"
            >
              <FaEnvelope size={20} />
              <span className="text-xs mt-1">Email</span>
            </a>

            <a
              href="tel:+880123456789"
              className="flex flex-col items-center hover:text-sky-400 transition"
            >
              <FaPhoneAlt size={20} />
              <span className="text-xs mt-1">Call</span>
            </a>

            <a
              href="#"
              className="flex flex-col items-center hover:text-sky-400 transition"
            >
              <FaMapMarkerAlt size={20} />
              <span className="text-xs mt-1">Location</span>
            </a>
          </div>
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 bg-black/70 z-30 md:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* main content */}
      <div className="w-full flex flex-col">
        {/* topbar / navbar */}
        <header className="bg-gray-800 p-2 flex text-white justify-between items-center ">
          <h1 className="font-extrabold">Logo</h1>
          <h1 className="font-extrabold">Dashboard</h1>
          <button
            className="p-2 rounded-md hover:bg-gray-700  xl:hidden transform transition-transform duration-500"
            onClick={() => setOpen(!open)}
          >
            <CiMenuFries size={30} />
          </button>
        </header>

        {/* Page content  */}
        <main className=" h-full">
          <TableOfEM_Data></TableOfEM_Data>
        </main>
      </div>
    </div>
  );
};

export default Home;
