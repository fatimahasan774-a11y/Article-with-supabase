import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa6";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import supabase from "../lib/supabase";
import { useAuth } from "../context/AuthContext.jsx";

const Header = () => {
  const navigate = useNavigate();
  const { user: contextUser, profile, isLoading: contextLoading } = useAuth();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [localUser, setLocalUser] = useState(null);
  const [localLoading, setLocalLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  const dropdownRef = useRef(null);

  const user = contextUser ?? localUser;
  const loading = contextLoading ?? localLoading;
  const isLoggedIn = Boolean(user);

  const rawName =
    profile?.username ||
    user?.user_metadata?.username ||
    user?.user_metadata?.display_name ||
    user?.email?.split("@")[0] ||
    "";

  const userName = rawName.trim().split(/\s+/)[0] || "user";
  const avatarUrl =
    profile?.avatar_url || user?.user_metadata?.avatar_url || null;

  useEffect(() => {
    setImgError(false);
  }, [avatarUrl]);

  const handleToggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
    setIsMenuOpen(false);
  };

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
    setDropdownOpen(false);
  };

  const closeAllMenus = () => {
    setDropdownOpen(false);
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    closeAllMenus();
    await supabase.auth.signOut();
    setLocalUser(null);
    navigate("/signin", { replace: true });
  };

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setLocalUser(data.session?.user ?? null);
      setLocalLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setLocalUser(session?.user ?? null);
      setLocalLoading(false);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                onClick={closeAllMenus}
                className="text-2xl font-bold text-orange-600 focus:outline-none focus:ring-0"
              >
                Blogify
              </Link>
            </div>

            <nav className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                to="/"
                onClick={closeAllMenus}
                className="inline-flex items-center px-1 pt-1 border-b-2 border-orange-500 text-sm font-medium text-gray-900 focus:outline-none focus:ring-0"
              >
                Home
              </Link>
              <Link
                to="/articles"
                onClick={closeAllMenus}
                className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-900 hover:border-gray-300 focus:outline-none focus:ring-0"
              >
                Articles
              </Link>
              <Link
                to="/write"
                onClick={closeAllMenus}
                className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-900 hover:border-gray-300 focus:outline-none focus:ring-0"
              >
                Write
              </Link>
              <Link
                to="/my-articles"
                onClick={closeAllMenus}
                className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-900 hover:border-gray-300 focus:outline-none focus:ring-0"
              >
                My articles
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            {loading ? null : isLoggedIn ? (
              <>
                <div className="text-sm text-gray-700 whitespace-nowrap">
                  <span>hello {userName.toLowerCase()}, </span>
                </div>

                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={handleToggleDropdown}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="menu"
                    className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-200 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                  >
                    {avatarUrl && !imgError ? (
                      <img
                        className="w-8 h-8 rounded-full object-cover"
                        src={avatarUrl}
                        alt="User avatar"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <FaUser className="h-4 w-4 text-orange-500" />
                    )}
                  </button>

                  {isDropdownOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 mt-2 w-48 rounded-md bg-white py-1 shadow-lg ring-1 ring-black/10 z-40"
                    >
                      <Link
                        to="/profile"
                        onClick={closeAllMenus}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Your Profile
                      </Link>
                      <Link
                        to="/my-articles"
                        onClick={closeAllMenus}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Manage Articles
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
              <div className="flex items-center space-x-2 sm:space-x-4">
                <Link
                  to="/signin"
                  onClick={closeAllMenus}
                  className="inline-flex items-center justify-center px-3 sm:px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-0"
                >
                  Sign In
                </Link>

                <Link
                  to="/signup"
                  onClick={closeAllMenus}
                  className="hidden sm:inline-flex items-center justify-center px-4 py-2 border border-orange-600 text-sm font-medium rounded-md text-orange-600 bg-white hover:bg-orange-50 focus:outline-none focus:ring-0"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <div className="-mr-2 flex items-center sm:hidden">
              <button
                type="button"
                onClick={handleToggleMenu}
                aria-expanded={isMenuOpen}
                aria-label="Toggle menu"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-0"
              >
                {isMenuOpen ? (
                  <IoMdClose className="block w-6 h-6" />
                ) : (
                  <CiMenuBurger className="block w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="sm:hidden border-t border-gray-200 bg-white px-4 pt-2 pb-3 space-y-1 shadow-md relative z-30">
          <Link
            to="/"
            onClick={closeAllMenus}
            className="block px-3 py-2 rounded-md text-base font-medium bg-orange-50 text-orange-600"
          >
            Home
          </Link>
          <Link
            to="/articles"
            onClick={closeAllMenus}
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600"
          >
            Articles
          </Link>
          <Link
            to="/write"
            onClick={closeAllMenus}
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600"
          >
            Write
          </Link>
          <Link
            to="/my-articles"
            onClick={closeAllMenus}
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600"
          >
            My Articles
          </Link>

          {isLoggedIn && (
            <div className="pt-2 mt-2 border-t border-gray-100 space-y-1">
              <Link
                to="/profile"
                onClick={closeAllMenus}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Profile
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-orange-50"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;