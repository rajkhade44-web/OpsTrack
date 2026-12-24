function Pagination({ pagination, onPageChange, disabled }) {
  if (!pagination || pagination.totalPages < 1) return null;

  const { page, totalPages, total, limit } = pagination;
  const firstItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const lastItem = Math.min(page * limit, total);

  return (
    <nav className="pagination" aria-label="Incident list pages">
      <span>
        Showing {firstItem}–{lastItem} of {total}
      </span>
      <div className="pagination-actions">
        <button
          className="secondary-button"
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={disabled || page <= 1}
        >
          Previous
        </button>
        <span aria-current="page">
          Page {page} of {totalPages}
        </span>
        <button
          className="secondary-button"
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={disabled || page >= totalPages}
        >
          Next
        </button>
      </div>
    </nav>
  );
}

export default Pagination;
