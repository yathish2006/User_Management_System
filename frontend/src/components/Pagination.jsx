"use client";

export default function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
  totalUsers,
  usersPerPage,
}) {
  if (totalPages <= 1) return null;

  const start = (currentPage - 1) * usersPerPage + 1;
  const end = Math.min(currentPage * usersPerPage, totalUsers);

  return (
    <div className="table-footer">

      <div className="footer-left">
        Showing {start} to {end} of {totalUsers} entries
      </div>

      <div className="footer-center">

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(1)}
        >
          &laquo; First
        </button>

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          &lsaquo; Prev
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            className={currentPage === index + 1 ? "active-page" : ""}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next &rsaquo;
        </button>

      </div>

      <div className="footer-right">

        <span>Rows per page:</span>

        <select defaultValue={usersPerPage}>
          <option>5</option>
          <option>10</option>
          <option>25</option>
        </select>

      </div>

    </div>
  );
}