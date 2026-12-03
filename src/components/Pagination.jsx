const Pagination = ({ pagination, onPageChange }) => {
  const { page, totalPages, hasNextPage, hasPrevPage } = pagination;
  if (totalPages <= 1) return null;

  // Show at most 5 page numbers around the current page
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const base = "rounded-md border px-3 py-1.5 text-sm font-medium";

  return (
    <nav
      className="mt-8 flex items-center justify-center gap-2"
      aria-label="Pagination"
    >
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={!hasPrevPage}
        className={`${base} bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40`}
      >
        Previous
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={`${base} ${
            p === page
              ? "border-indigo-600 bg-indigo-600 text-white"
              : "bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNextPage}
        className={`${base} bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40`}
      >
        Next
      </button>
    </nav>
  );
};

export default Pagination;
