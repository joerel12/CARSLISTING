// src/components/BottomModal.jsx
export default function BottomModal({ open, onClose, children }) {
  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white shadow-lg rounded-t-xl transform ${open ? "translate-y-0" : "translate-y-full"} transition-transform duration-300 z-50`}>
      <div className="p-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold">Quick Filters</h3>
          <button onClick={onClose} className="text-gray-500">Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}
