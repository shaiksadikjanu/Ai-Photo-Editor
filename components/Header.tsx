
import React from 'react';

export const Header = () => {
  return (
    <header className="py-4 px-6 text-center">
      <h1 className="text-3xl font-bold text-white tracking-tight sm:text-4xl">
        <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          AI Photo Editor
        </span>
      </h1>
      <p className="mt-2 text-md text-gray-400">
        Powered by Gemini Nano Banana
      </p>
    </header>
  );
};
