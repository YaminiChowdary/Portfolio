import React from "react";

export default function Header() {
  return (
    <header className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center p-6" role="banner">
      <nav className="w-full max-w-4xl flex items-center justify-between px-4 mb-6" aria-label="Primary">
        <div className="text-lg font-medium">Yamini Yannamaddi</div>
        <div className="space-x-4">
          <a href="#main-content" className="hover:underline focus:underline">About</a>
          <a href="#projects" className="hover:underline focus:underline">Projects</a>
          <a href="#contact" className="hover:underline focus:underline">Contact</a>
        </div>
      </nav>

      <img 
        src="/profile.jpg" 
        alt="Portrait of Yamini Yannamaddi" 
        className="w-40 h-40 rounded-full shadow-lg mb-4 border-4 border-white"
      />

      <h1 className="text-4xl font-bold">Yamini Yannamaddi</h1>
      <p className="text-xl mt-2">Full Stack Developer | Passionate about AI & Learning</p>

      <div className="mt-6">
        <a href="#contact" className="inline-block bg-white text-blue-700 px-4 py-2 rounded font-semibold shadow hover:bg-gray-100 focus:outline-none">Contact me</a>
      </div>
    </header>
  );
}
