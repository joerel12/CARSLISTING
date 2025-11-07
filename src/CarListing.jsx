import cars from "./Data/cars";
import { Link } from "react-router-dom";

export default function CarListing() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {cars.map((car) => (
        <div
          key={car.id}
          className="bg-black/60 border border-yellow-700/30 rounded-2xl p-4 shadow-xl backdrop-blur-md hover:scale-[1.01] transition"
        >
          <img
            src={car.image}
            alt={car.name}
            className="rounded-xl w-full h-48 object-cover"
          />

          <h3 className="mt-3 text-xl font-bold text-yellow-500">{car.name}</h3>
          <p className="text-gray-300">{car.type} — {car.transmission}</p>

          <div className="mt-2 font-bold text-lg text-yellow-500">
            ₱{car.price}/day
          </div>

          <Link to={`/car/${car.id}`}>
            <button className="mt-4 bg-yellow-500 text-black w-full py-2 rounded-xl font-bold hover:bg-yellow-400">
              View Details
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}
