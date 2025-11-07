import { useParams } from "react-router-dom";
import cars from "../Data/cars";
import BookNowModal from "../components/BookNowModal";
import { useState } from "react";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find((c) => c.id === parseInt(id));
  const [bookOpen, setBookOpen] = useState(false);
  



  return (
    <div className="min-h-screen bg-black text-white p-6 pt-24">
      <img src={car.image} className="rounded-2xl w-full h-64 object-cover" />

      <h2 className="mt-4 text-3xl font-bold text-yellow-500">{car.name}</h2>
      <p className="text-gray-400 mt-1">{car.type} • {car.transmission}</p>

      <div className="mt-4 text-2xl font-bold text-yellow-500">
        ₱{car.price}/day
      </div>

      <button
  onClick={() => setBookOpen(true)}
  className="mt-6 w-full bg-yellow-500 text-black py-3 rounded-xl text-lg font-bold hover:bg-yellow-400"
>
  Book Now
</button>

<BookNowModal open={bookOpen} onClose={() => setBookOpen(false)} car={car} />

    </div>
  );
}
