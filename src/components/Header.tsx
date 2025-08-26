import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-[#1a1f2a] text-white py-4 px-6 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-8 h-8 text-blue-500"
          >
            <path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" />
            <path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.751 6.751 0 01-6 6.709v2.291h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.291a6.751 6.751 0 01-6-6.709v-1.5A.75.75 0 016 10.5z" />
          </svg>
          <span className="font-bold text-xl">VoiceAI</span>
        </div>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <a href="#" className="hover:text-blue-400 transition-colors">Home</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition-colors">Features</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition-colors">Pricing</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition-colors">Contact</a>
            </li>
          </ul>
        </nav>
        <div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;