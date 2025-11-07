// src/components/CarCard.jsx
import React from "react";

export default function CarCard({ car, onView }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <img src={car.image} alt={car.model} className="w-full h-44 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-lg font-bold">{car.model}</h4>
            <p className="text-sm text-gray-500">{car.description}</p>
          </div>
          <div className="text-right">
            <div className="text-purple-600 font-bold text-lg">${car.price}<span className="text-xs font-normal">/day</span></div>
          </div>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            <div>{car.seats} seats</div>
            <div>{car.transmission}</div>
          </div>
          <div>
            <button onClick={() => onView(car.id)} className="bg-purple-600 text-white px-4 py-2 rounded-lg">
              View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
