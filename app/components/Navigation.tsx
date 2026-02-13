"use client";

import Link from "next/link";

export const Navigation = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        {/* Logo / Site name */}
        <Link href="/" className="text-2xl font-bold">
          The Zoo
        </Link>

        {/* Navigation links */}
        <nav>
          <ul className="flex gap-6">
            <li>
              <Link
                href="/"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Hem
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/animals"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Animals
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
