import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();

  const { token, setToken, userData } = useContext(AppContext);

  const [showMenu, setShowMenu] = useState(false);
  // const [token, setToken] = useState(true);

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
  };

  return (
    <nav className="flex items-center justify-between px-5 sm:px-10 py-3 border-b border-gray-300 sticky top-0 bg-white z-30">
      {/* Logo */}
      <img
        onClick={() => navigate("/")}
        className="w-32 sm:w-40 cursor-pointer"
        src="/images/assets_frontend/logo.svg"
        alt="Logo"
      />

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
        {["/", "/doctors", "/about", "/contact"].map((path, i) => (
          <NavLink
            key={i}
            to={path}
            className={({ isActive }) =>
              `relative py-1 hover:text-[#5f6FFF] ${
                isActive ? "text-[#5f6FFF]" : ""
              }`
            }
          >
            {path === "/"
              ? "HOME"
              : path === "/doctors"
              ? "ALL DOCTORS"
              : path === "/about"
              ? "ABOUT"
              : "CONTACT"}
          </NavLink>
        ))}
      </ul>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {token && userData ? (
          <div className="relative group cursor-pointer flex items-center gap-2">
            <img
              className="w-9 h-9 rounded-md object-cover"
              src={userData.image}
              alt="Profile"
            />
            <img
              className="w-3"
              src="/images/assets_frontend/dropdown_icon.svg"
              alt="Dropdown"
            />

            {/* Dropdown Menu */}
            <div className="absolute top-10 right-0 bg-white shadow-lg rounded-lg text-gray-700 w-44 py-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200">
              <p
                onClick={() => navigate("/my-profile")}
                className="hover:bg-gray-100 py-2 px-4 cursor-pointer"
              >
                🧑🏻‍🏫 My Profile
              </p>
              <p
                onClick={() => navigate("/my-appointments")}
                className="hover:bg-gray-100 py-2 px-4 cursor-pointer"
              >
                📃 My Appointments
              </p>
              <p
                onClick={logout}
                className="hover:bg-gray-100 py-2 px-4 cursor-pointer"
              >
                ⛔ Logout
              </p>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-[#5f6FFF] text-white px-6 py-2 rounded-md font-medium hidden md:block hover:bg-[#4b59ff] transition-all"
          >
            Create Account
          </button>
        )}

        {/* Mobile Menu Icon */}
        <img
          onClick={() => setShowMenu(true)}
          className="w-7 md:hidden cursor-pointer"
          src="/images/assets_frontend/menu_icon.svg"
          alt="Menu"
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-lg z-40 transform transition-transform duration-300 ease-in-out ${
          showMenu ? "translate-x-0 w-3/4 sm:w-2/5" : "translate-x-full w-0"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-6 border-b border-gray-200">
          <img
            className="w-32"
            src="/images/assets_frontend/logo.svg"
            alt="Logo"
          />
          <img
            className="w-6 cursor-pointer"
            onClick={() => setShowMenu(false)}
            src="/images/assets_frontend/cross_icon.png"
            alt="Close"
          />
        </div>

        <ul className="flex flex-col gap-4 mt-6 text-gray-700 font-medium px-6">
          {["/", "/doctors", "/about", "/contact"].map((path, i) => (
            <NavLink
              key={i}
              to={path}
              onClick={() => setShowMenu(false)}
              className="py-3 px-4 rounded hover:bg-gray-100 hover:text-[#5f6FFF] transition"
            >
              {path === "/"
                ? "Home"
                : path === "/doctors"
                ? "All Doctors"
                : path === "/about"
                ? "About"
                : "Contact"}
            </NavLink>
          ))}

          {!token && (
            <button
              onClick={() => {
                navigate("/login");
                setShowMenu(false);
              }}
              className="bg-[#5f6FFF] text-white py-3 mt-2 rounded-md font-medium w-full"
            >
              Create Account
            </button>
          )}
        </ul>
      </div>

      {/* Overlay when menu open */}
      {showMenu && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-30 md:hidden"
          onClick={() => setShowMenu(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
