import { X } from "lucide-react";
import { useState, useEffect } from "react";

export default function BookNowModal({ open, onClose, car }) {
  const [pickup, setPickup] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (pickup && returnDate && car) {
      const start = new Date(pickup);
      const end = new Date(returnDate);

      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

      setTotalPrice(days > 0 ? days * car.price : 0);
    }
  }, [pickup, returnDate, car]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-lg flex items-center justify-center z-[999]">
      
      {/* Modal Box */}
      <div className="bg-black/80 border border-yellow-600/40 rounded-2xl p-6 w-[90%] max-w-md relative shadow-xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-yellow-400 hover:text-yellow-200"
        >
          <X size={24} />
        </button>

        {/* Car Info */}
        {car && (
          <div className="mb-4">
            <img src={car.image} alt={car.name} className="rounded-xl h-36 w-full object-cover" />
            <h2 className="text-xl font-bold mt-3 text-yellow-400">{car.name}</h2>
            <p className="text-gray-300">{car.type} • {car.transmission}</p>
            <p className="text-yellow-400 font-bold">₱{car.price}/day</p>
          </div>
        )}

        {/* Date Inputs */}
        <label className="text-gray-200 text-sm mb-1 block">Pick-up Date:</label>
        <input
          type="date"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/60 text-white border border-yellow-700/40 outline-none mb-3"
        />

        <label className="text-gray-200 text-sm mb-1 block">Return Date:</label>
        <input
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/60 text-white border border-yellow-700/40 outline-none mb-4"
        />

        {/* Total Price */}
        <div className="text-lg font-bold text-yellow-400">
          Total: ₱{totalPrice || 0}
        </div>

        {/* Reserve Button */}
        <button className="mt-4 w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black py-3 rounded-xl text-lg font-bold hover:scale-105 transition">
          Reserve Now
        </button>
      </div>
    </div>
  );
}
