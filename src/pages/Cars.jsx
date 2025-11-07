import { useState, useMemo } from "react";
import { cars as allCars } from "../Data/cars";
import SearchBar from "../components/SearchBar";
import CarCard from "../components/CarCard";
import Pagination from "../components/Pagination";

export default function Cars({ onView }) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 6;

  const filtered = useMemo(() => {
    return allCars.filter(c => 
      c.model.toLowerCase().includes(q.toLowerCase()) ||
      c.description.toLowerCase().includes(q.toLowerCase())
    );
  }, [q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = filtered.slice((page-1)*perPage, page*perPage);

  return (
    <div className="container mx-auto px-6 py-8">
      <h2 className="text-2xl font-bold mb-4">Available Cars</h2>

      <SearchBar value={q} onChange={setQ} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {current.map(car => (
          <CarCard key={car.id} car={car} onView={(id)=> onView(id)} />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}
