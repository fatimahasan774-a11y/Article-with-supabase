import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaTwitter } from "react-icons/fa";


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isLoggedIn, setLoggedIn] = useState(true);

  const userName = "Fatima";
  const avatarUrl = null
    // "https://images.unsplash.com/photo-1758335068076-7564a9ada09f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

  const handleLogout = () => {
    setDropdownOpen(false);
    setLoggedIn(false);
  };

  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                className="text-2xl font-bold text-orange-600 focus:outline-none focus:ring-0"
              >
                Blogify
              </Link>
            </div>

            {/* nav */}
            <nav className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                to="/"
                className="inline-flex items-center px-1 pt-1 border-b-2 border-orange-500 text-sm font-medium text-gray-900 focus:outline-none focus:ring-0"
              >
                Home
              </Link>
              <Link
                to="/articles"
                className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-900 focus:outline-none focus:ring-0"
              >
                Articles
              </Link>
              <Link
                to="/write"
                className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-900 focus:outline-none focus:ring-0"
              >
                Write
              </Link>
              <Link
                to="/my-articles"
                className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-900 focus:outline-none focus:ring-0"
              >
                My articles
              </Link>
            </nav>
          </div>

          {/* right */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <div className="text-sm text-gray-700">
                  <span>hello {userName.toLowerCase()}, </span>
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={isDropdownOpen}
                    className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-200 text-sm
                     font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500">
                        <FaTwitter />

                    {avatarUrl ? (
                      <img
                        className="w-8 h-8 rounded-full object-cover"
                        src={avatarUrl}
                        alt="User avatar"
                      />
                    ) : (
                      userName.charAt(0).toUpperCase()
                    )}
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-44 rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 z-20">
                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Profile
                      </Link>
                      <Link
                        to="/my-articles"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        My articles
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                      >
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/signin"
                  className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-0"
                >
                  Sign In
                </Link>

                <Link
                  to="/signup"
                  className="hidden sm:inline-flex items-center justify-center px-4 py-2 border border-orange-600 text-sm font-medium rounded-md text-orange-600 bg-white hover:bg-orange-50 focus:outline-none focus:ring-0"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;