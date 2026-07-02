export default function Pagination({ pagination, onPageChange }) {
  const { page, totalPages } = pagination;
  if (totalPages <= 1) return null;
  const pages = Array.from(
    { length: Math.min(totalPages, 7) },
    (_, i) => i + 1,
  );

  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 rounded border text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition"
      >
        ← Previous
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className="w-10 h-10 rounded text-sm font-semibold transition"
          style={
            p === page
              ? { background: "#2962ff", color: "#fff" }
              : { border: "1px solid #e5e7eb", color: "#374151" }
          }
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="px-4 py-2 rounded border text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition"
      >
        Next →
      </button>
    </div>
  );
}
