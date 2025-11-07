// src/components/Navbar.jsx
import React from "react";
import { Sun } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md py-4">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="text-2xl font-extrabold text-gray-800">CarRentals<span className="text-purple-600">.</span></div>
        <nav className="flex items-center gap-4">
          <a href="/" className="text-gray-600 hover:text-gray-900">Home</a>
          <a href="/cars" className="text-gray-600 hover:text-gray-900">Cars</a>
          <a href="/booking" className="text-gray-600 hover:text-gray-900">Booking</a>
          <button className="p-2 rounded-md border"><Sun size={18} /></button>
        </nav>
      </div>
    </header>
  );
}
