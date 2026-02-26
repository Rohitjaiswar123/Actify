/**
 * Pagination — Page controls for the table.
 * Displays page numbers, prev/next buttons, and result count.
 *
 * Props:
 *  - currentPage: current active page (1-indexed)
 *  - totalItems: total number of items after filtering
 *  - itemsPerPage: number of items per page (10)
 *  - onPageChange: callback to change the current page
 */
function Pagination({ currentPage, totalItems, itemsPerPage, onPageChange }) {
    const totalPages = Math.ceil(totalItems / itemsPerPage)

    if (totalPages <= 1) return null

    /**
     * Generates an array of page numbers to display.
     * Shows a window of pages around the current page with ellipsis.
     */
    function getPageNumbers() {
        const pages = []
        const maxVisible = 5

        if (totalPages <= maxVisible + 2) {
            for (let i = 1; i <= totalPages; i++) pages.push(i)
        } else {
            pages.push(1)
            let start = Math.max(2, currentPage - 1)
            let end = Math.min(totalPages - 1, currentPage + 1)

            if (currentPage <= 3) {
                end = Math.min(maxVisible, totalPages - 1)
            }
            if (currentPage >= totalPages - 2) {
                start = Math.max(2, totalPages - maxVisible + 1)
            }

            if (start > 2) pages.push('...')
            for (let i = start; i <= end; i++) pages.push(i)
            if (end < totalPages - 1) pages.push('...')
            pages.push(totalPages)
        }

        return pages
    }

    return (
        <div className="pagination">
            <span className="pagination-info">
                Showing {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)}–
                {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} results
            </span>
            <div className="pagination-controls">
                <button
                    className="pagination-btn"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                >
                    ‹ Prev
                </button>
                {getPageNumbers().map((page, idx) =>
                    page === '...' ? (
                        <span key={`ellipsis-${idx}`} className="pagination-ellipsis">
                            …
                        </span>
                    ) : (
                        <button
                            key={page}
                            className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                            onClick={() => onPageChange(page)}
                            aria-label={`Page ${page}`}
                            aria-current={currentPage === page ? 'page' : undefined}
                        >
                            {page}
                        </button>
                    )
                )}
                <button
                    className="pagination-btn"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                >
                    Next ›
                </button>
            </div>
        </div>
    )
}

export default Pagination
