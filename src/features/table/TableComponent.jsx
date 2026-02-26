import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setSortConfig } from './tableSlice'
import SortIcon from './SortIcon'
import Pagination from './Pagination'

/**
 * Column definitions for the table.
 * Each column has a key (matching data property), label (display name), and type.
 */
const COLUMNS = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'name', label: 'Name', type: 'string' },
    { key: 'email', label: 'Email', type: 'string' },
    { key: 'role', label: 'Role', type: 'string' },
    { key: 'department', label: 'Department', type: 'string' },
    { key: 'salary', label: 'Salary', type: 'number' },
    { key: 'joinDate', label: 'Join Date', type: 'date' },
    { key: 'status', label: 'Status', type: 'string' },
]

const ITEMS_PER_PAGE = 10

/**
 * TableComponent — Main table displaying employee data from Redux store.
 * Features: sortable column headers, pagination (10 per page), responsive design.
 */
function TableComponent() {
    const dispatch = useDispatch()
    const filteredData = useSelector((state) => state.table.filteredData)
    const sortConfig = useSelector((state) => state.table.sortConfig)
    const searchTerm = useSelector((state) => state.table.searchTerm)

    const [currentPage, setCurrentPage] = useState(1)

    // Reset to page 1 whenever the filter or sort changes
    useEffect(() => {
        setCurrentPage(1)
    }, [searchTerm, sortConfig.key, sortConfig.direction])

    // Calculate paginated data
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const paginatedData = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE)

    /**
     * Handles column header click for sorting.
     */
    function handleSort(columnKey) {
        dispatch(setSortConfig(columnKey))
    }

    /**
     * Formats cell values for display (e.g., salary with commas, date formatting).
     */
    function formatCell(value, type) {
        if (type === 'number' && typeof value === 'number') {
            return value.toLocaleString('en-IN')
        }
        if (type === 'date') {
            return new Date(value).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            })
        }
        return value
    }

    return (
        <div className="table-container">
            <div className="table-wrapper">
                <table className="data-table" id="employee-table">
                    <thead>
                        <tr>
                            {COLUMNS.map((col) => (
                                <th
                                    key={col.key}
                                    onClick={() => handleSort(col.key)}
                                    className="sortable-header"
                                    role="columnheader"
                                    aria-sort={
                                        sortConfig.key === col.key
                                            ? sortConfig.direction === 'asc'
                                                ? 'ascending'
                                                : 'descending'
                                            : 'none'
                                    }
                                >
                                    {col.label}
                                    <SortIcon columnKey={col.key} sortConfig={sortConfig} />
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.length === 0 ? (
                            <tr>
                                <td colSpan={COLUMNS.length} className="no-data">
                                    No results found. Try adjusting your search.
                                </td>
                            </tr>
                        ) : (
                            paginatedData.map((row) => (
                                <tr key={row.id}>
                                    {COLUMNS.map((col) => (
                                        <td key={col.key} data-label={col.label}>
                                            {col.key === 'status' ? (
                                                <span
                                                    className={`status-badge ${row[col.key].toLowerCase()}`}
                                                >
                                                    {row[col.key]}
                                                </span>
                                            ) : (
                                                formatCell(row[col.key], col.type)
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination
                currentPage={currentPage}
                totalItems={filteredData.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onPageChange={setCurrentPage}
            />
        </div>
    )
}

export default TableComponent
