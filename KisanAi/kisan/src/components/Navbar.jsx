import React, { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { AuthContext } from "../context/AuthContext"; // 🔥 add auth

// ---------------- Icons ----------------
const Menu = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-menu"
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const X = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-x"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);
// ---------------------------------------

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const { language, setLanguage } = useLanguage();
  const { accessToken, logout, user } = useContext(AuthContext); // 🔥 auth context

  // Hide navbar on login/register pages
  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  const active =
    "text-emerald-600 font-bold relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[3px] after:bg-emerald-600 after:rounded-full";

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/market", label: "Market" },
    { to: "/ai-diary", label: "AI Diary" },
    { to: "/features", label: "Features" },
    { to: "/community", label: "Community" },
  ];

  const LinkItem = ({ to, label, className }) => (
    <Link
      to={to}
      onClick={() => setIsOpen(false)}
      className={
        location.pathname === to
          ? active
          : `hover:text-emerald-600 transition-colors duration-200 relative group ${className}`
      }
    >
      {label}
      {/* hover underline */}
      <span className="absolute bottom-[-4px] left-0 w-0 h-[3px] bg-emerald-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
    </Link>
  );

  // ---- Logout Handler ----
  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      <motion.nav
        className="bg-white text-gray-800 border-b border-gray-200 shadow-sm sticky top-0 z-50"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center py-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl text-emerald-600">🌱</span>
            <h1 className="text-2xl font-extrabold text-gray-900">
              Krishi Astra
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 text-lg font-medium">
            {navLinks.map((link) => (
              <LinkItem
                key={link.to}
                to={link.to}
                label={link.label}
                className="text-gray-700"
              />
            ))}

            {/* Language Selector */}
            <select
              className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg border border-gray-300 shadow-inner focus:ring-emerald-500"
              onChange={(e) => setLanguage(e.target.value)}
              value={language}
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="te">Telugu</option>
              <option value="mr">Marathi</option>
              <option value="bn">Bengali</option>
              <option value="ta">Tamil</option>
              <option value="kn">Kannada</option>
              <option value="gu">Gujarati</option>
              <option value="pa">Punjabi</option>
              <option value="ur">Urdu</option>
            </select>

            {/* 🔐 AUTH BUTTONS */}
            {!accessToken ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300"
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-emerald-600"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, height: "auto" },
          closed: { opacity: 0, height: 0, transition: { duration: 0.3 } },
        }}
        className={`lg:hidden absolute w-full bg-white shadow-xl z-40 overflow-hidden ${
          isOpen ? "py-4 border-b border-gray-200" : ""
        }`}
      >
        <div className="flex flex-col space-y-4 px-6">
          {navLinks.map((link) => (
            <LinkItem
              key={link.to}
              to={link.to}
              label={link.label}
              className="text-gray-700 text-lg py-1 border-b border-gray-100"
            />
          ))}

          {/* Mobile Language Selector */}
          <div className="pt-4">
            <label className="text-sm font-semibold text-gray-600">
              Select Language:
            </label>
            <select
              className="w-full bg-gray-100 text-gray-700 px-3 py-2 rounded-lg border border-gray-300 focus:ring-emerald-500"
              onChange={(e) => setLanguage(e.target.value)}
              value={language}
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="te">Telugu</option>
              <option value="mr">Marathi</option>
              <option value="bn">Bengali</option>
              <option value="ta">Tamil</option>
              <option value="kn">Kannada</option>
              <option value="gu">Gujarati</option>
              <option value="pa">Punjabi</option>
              <option value="ur">Urdu</option>
            </select>
          </div>

          {/* 🔐 AUTH BUTTONS MOBILE */}
          {!accessToken ? (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center px-4 py-3 bg-emerald-600 text-white rounded-lg"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="w-full text-center px-4 py-3 bg-gray-200 text-gray-800 rounded-lg"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full text-center px-4 py-3 bg-red-500 text-white rounded-lg"
            >
              Logout
            </button>
          )}
        </div>
      </motion.div>
    </>
  );
}