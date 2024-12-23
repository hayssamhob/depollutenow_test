import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-50">
      <div className="mx-auto max-w-[1280px] px-4 py-3 sm:py-4 sm:px-6 lg:px-6 md:flex md:items-center md:justify-between">
        <div className="flex justify-center space-x-4 sm:space-x-6 md:order-2">
          <Link to="/terms" className="text-sm text-gray-500 hover:text-gray-600">
            Terms of Service
          </Link>
          <Link to="/data-policy" className="text-sm text-gray-500 hover:text-gray-600">
            Data Policy
          </Link>
          <Link to="/contact" className="text-sm text-gray-500 hover:text-gray-600">
            Contact
          </Link>
        </div>
        <div className="mt-3 md:order-1 md:mt-0">
          <p className="text-center text-xs sm:text-sm leading-5 text-gray-500">
            &copy; 2024 Depollute Now. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
