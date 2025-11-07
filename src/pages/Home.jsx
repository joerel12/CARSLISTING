// src/pages/Home.jsx
import React from "react";
import { cars } from "../Data/cars";

export default function Home() {
  // pick 3 featured cars
  const featured = cars.slice(0, 3);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <section className="container mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
          Build Modern Web Apps with <span className="text-purple-600">Ease</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Create fast, responsive, and modern web applications using React and Tailwind CSS. Find your ride today.</p>

        <div className="mt-10">
          <a href="/cars" className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg shadow">
            Order Now →
          </a>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold mb-6">Featured Cars</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map(c => (
            <div key={c.id} className="rounded-2xl overflow-hidden shadow-lg bg-white">
              <img src={c.image} alt={c.model} className="h-56 w-full object-cover"/>
              <div className="p-4">
                <h3 className="font-bold text-lg">{c.model}</h3>
                <p className="text-sm text-gray-500">{c.description}</p>
                <div className="mt-3 text-purple-600 font-semibold">${c.price}/day</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
