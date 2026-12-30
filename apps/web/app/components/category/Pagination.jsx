export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-2.5 pt-10"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="  lowercase hover:text-black/70 duration-400  cursor-pointer text-sm"
      >
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className=" lowercase hover:text-black/70 duration-400  cursor-pointer text-sm"
          >
            {page}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className=" lowercase hover:text-black/70 duration-400  cursor-pointer text-sm"
      >
        Next
      </button>
    </nav>
  );
}