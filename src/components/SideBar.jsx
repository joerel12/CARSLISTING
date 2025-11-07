export default function Sidebar({ open, onClose }) {
  return (
    <div
      className={`fixed top-0 left-0 h-full w-64 bg-black/90 backdrop-blur-xl 
      border-r border-yellow-600/40 p-4 shadow-lg z-50 text-yellow-300 
      transform ${open ? "translate-x-0" : "-translate-x-full"} 
      transition-transform duration-300`}
    >
      <div className="p-4 font-bold text-xl border-b border-gray-700">
        Menu
      </div>

      <ul className="p-4 space-y-3">
        <li className="hover:text-yellow-400 cursor-pointer">Home</li>
        <li className="hover:text-yellow-400 cursor-pointer">Bookings</li>
        <li className="hover:text-yellow-400 cursor-pointer">Profile</li>
      </ul>

      <button
        className="absolute top-4 right-4 text-yellow-400 hover:text-yellow-200"
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
}
