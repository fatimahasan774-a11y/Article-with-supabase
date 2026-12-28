
import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                className="text-2xl font-bold text-orange-600">Blogify</Link>
            </div>
            {/* nav */}
            <nav className="hidden sm:ml-6  sm:flex sm:space-x-8">
                <Link to='/' className="inline-flex items-center px-1 
                pt-1 border-b-2 border-orange-500 text-sm 
                 font-medium text-gray-900">Home</Link>
                  <Link to='/articles' className="inline-flex items-center px-1 
                pt-1 border-b-z border-orange-transparent text-sm 
                 font-medium text-gray-900">Articles</Link>
                  <Link to='/write' className="inline-flex items-center px-1 
                pt-1 border-b-2 border-transparent text-sm 
                 font-medium text-gray-900">Write</Link>
                <Link to='/' className="inline-flex items-center px-1 
                pt-1 border-b-2 border-transparent text-sm 
                 font-medium text-gray-900">Write</Link>
                 <Link to='my Articles' className="inline-flex items-center px-1 
                pt-1 border-b-2 border-transparent text-sm 
                 font-medium text-gray-900">My articles</Link>
            </nav>
          </div>

          {/* right */}
          <div className="flex items-center space-x-4" >
            <div>
                <span>hello, hamoud</span>

            </div>

    
{/* buttons */}
<div className="flex items-center space-x-4">
  <Link
    to="/signin"
    className="inline-flex items-center justify-center px-4 py-2 border
     border-transparent text-sm font-medium rounded-md text-white bg-orange-600 
     hover:bg-orange-700 focus:outline-none"
  >
    Sign In
  </Link>

  <Link
    to="/signup"
    className="hidden sm:inline-flex items-center justify-center px-4 py-2 border
     border-orange-600 text-sm font-medium rounded-md text-orange-600
      bg-white hover:bg-orange-50 focus:outline-none"
  >
    Sign Up
  </Link>
</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
