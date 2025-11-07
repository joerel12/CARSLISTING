// src/components/SearchBar.jsx
export default function SearchBar({ value, onChange }) {
  return (
    <div className="mb-4">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by model or description..."
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
    </div>
  );
}
