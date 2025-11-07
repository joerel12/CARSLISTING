import { Link } from "react-router-dom";

export default function BottomNav() {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center">
      <div className="bg-black/70 backdrop-blur-md border border-yellow-600/40 shadow-[0_0_10px_rgba(255,215,0,0.35)] rounded-3xl px-6 py-3 flex justify-around w-[90%] max-w-md text-yellow-400">

        <Link to="/" className="flex flex-col items-center hover:text-yellow-200 transition">
          <span className="text-xl">🏠</span>
          <span className="text-xs font-semibold">Home</span>
        </Link>

        <Link to="/" className="flex flex-col items-center hover:text-yellow-200 transition">
          <span className="text-xl">🚗</span>
          <span className="text-xs font-semibold">Cars</span>
        </Link>

        <Link to="/booking" className="flex flex-col items-center hover:text-yellow-200 transition">
          <span className="text-xl">📅</span>
          <span className="text-xs font-semibold">Booking</span>
        </Link>

        <Link to="/settings" className="flex flex-col items-center hover:text-yellow-200 transition">
          <span className="text-xl">⚙️</span>
          <span className="text-xs font-semibold">Settings</span>
        </Link>

      </div>
    </div>
  );
}
