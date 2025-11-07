import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard(){
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(()=> {
    fetchCars();
    fetchBookings();
  },[]);

  async function fetchCars(){
    const r = await axios.get('/api/cars');
    setCars(r.data);
  }
  async function fetchBookings(){
    const r = await axios.get('/api/admin/bookings');
    setBookings(r.data);
  }

  return (
    <div className="p-6 min-h-screen bg-black text-white">
      <h1 className="text-2xl font-bold text-yellow-400 mb-4">Admin Dashboard</h1>

      <section className="mb-6">
        <h2 className="text-xl font-semibold">Cars</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
          {cars.map(c => (
            <div key={c.id} className="p-4 border border-yellow-700/20 rounded-xl bg-black/60">
              <img src={c.image} className="h-32 w-full object-cover rounded" />
              <h3 className="mt-2 font-bold text-yellow-400">{c.name}</h3>
              <p className="text-gray-300">₱{c.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Bookings</h2>
        <div className="mt-3 space-y-3">
          {bookings.map(b => (
            <div key={b.id} className="p-3 rounded-xl bg-black/60 border border-yellow-700/20">
              <div className="flex justify-between">
                <div>
                  <div className="font-bold">{b.name || (b.user?.name ?? 'Guest')}</div>
                  <div className="text-sm text-gray-300">{b.pickup_date} → {b.return_date}</div>
                </div>
                <div className="text-yellow-400 font-semibold">₱{b.total}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
