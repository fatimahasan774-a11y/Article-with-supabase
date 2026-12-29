import React from "react";
import { Link } from "react-router-dom";
import { FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-orange-600 transition-colors">
            Home
          </Link>
          <Link to="/articles" className="hover:text-orange-600 transition-colors">
            Articles
          </Link>
          <Link to="/tags" className="hover:text-orange-600 transition-colors">
            Tags
          </Link>
          <Link to="/about" className="hover:text-orange-600 transition-colors">
            About Us
          </Link>
          <Link to="/contact" className="hover:text-orange-600 transition-colors">
            Contact
          </Link>
        </nav>

        {/* Social icons */}
        <div className="mt-6 flex justify-center space-x-6 text-gray-400">
          <a
            href="#"
            aria-label="Twitter"
            className="hover:text-gray-600 transition-colors"
          >
            <FaTwitter className="h-5 w-5" />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="hover:text-gray-600 transition-colors"
          >
            <FaInstagram className="h-5 w-5" />
          </a>
          <a
            href="#"
            aria-label="GitHub"
            className="hover:text-gray-600 transition-colors"
          >
            <FaGithub className="h-5 w-5" />
          </a>
        </div>

        {/* Copyright */}
        <p className="mt-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Blogify. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;