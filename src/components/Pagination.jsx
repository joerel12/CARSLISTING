export default function Pagination({ page, totalPages, setPage }) {
  return (
    <div className="flex items-center justify-center gap-3 mt-6">
      <button onClick={() => setPage(page - 1)} disabled={page <= 1} className="px-3 py-1 rounded border">Prev</button>
      <div>Page {page} / {totalPages}</div>
      <button onClick={() => setPage(page + 1)} disabled={page >= totalPages} className="px-3 py-1 rounded border">Next</button>
    </div>
  );
}
