import React from "react";

const Footer = () => (
  <footer className="w-full bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 py-8 mt-16">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-gray-600 dark:text-gray-300 text-sm">
        © {new Date().getFullYear()} Aceternity. All rights reserved.
      </div>
      <div className="flex gap-4">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-black dark:hover:text-white transition"
        >
          GitHub
        </a>
        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-black dark:hover:text-white transition"
        >
          Twitter
        </a>
        <a
          href="mailto:info@aceternity.com"
          className="text-gray-500 hover:text-black dark:hover:text-white transition"
        >
          Contact
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;