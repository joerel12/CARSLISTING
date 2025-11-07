// src/components/SidePanel.jsx
export default function SidePanel({ open, onClose }) {
  return (
    <div
      className={`fixed inset-y-0 left-0 w-72 bg-white shadow-xl transform ${open ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 z-50`}
    >
      <div className="p-5 border-b">
        <div className="text-xl font-bold">Menu</div>
      </div>

      <div className="p-5 space-y-3">
        <a className="block text-gray-700 hover:text-purple-600" href="/">Home</a>
        <a className="block text-gray-700 hover:text-purple-600" href="/cars">Cars</a>
        <a className="block text-gray-700 hover:text-purple-600" href="/booking">Booking</a>
        <a className="block text-gray-700 hover:text-purple-600" href="#">Profile</a>
      </div>

      <button onClick={onClose} className="absolute top-4 right-4 text-gray-500">✕</button>
    </div>
  );
}
