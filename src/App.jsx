import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./components/SideBar";
import BottomModal from "./components/BottomModal";
import CarListing from "./CarListing";
import BottomNav from "./components/BottomNav";
import LuxuryHero from "./components/LuxuryHero";
import LuxuryLoader from "./components/LuxuryLoader";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();


  return (
    <div className="min-h-screen bg-black pb-32 text-white">
      <LuxuryLoader />

      {/* ✅ Transparent Luxury Navbar */}
      <div className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-black/40 backdrop-blur-md border-b border-yellow-600/30">
        <h1 className="text-xl font-extrabold tracking-wide text-yellow-500">
          EliteDrive Rentals
        </h1>

        <div className="flex gap-3">
          <button
            className="px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-semibold"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>

          <button
            className="px-4 py-2 rounded-xl bg-yellow-700 hover:bg-yellow-600 text-white font-semibold"
            onClick={() => setModalOpen(true)}
          >
            Filters
          </button>
        </div>
      </div>

      {/* ✅ Luxury Animated Hero Slideshow */}
      <div className="pt-20">
        <LuxuryHero onPrimaryCta={() => navigate("/")} />
      </div>

      {/* ✅ Cars Section */}
      <div className="mt-8 px-4">
        <CarListing />
      </div>

      {/* ✅ Sidebar & Filter Modal */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <BottomModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* ✅ Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
