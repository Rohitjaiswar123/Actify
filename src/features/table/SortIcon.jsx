/**
 * SortIcon — Displays the current sort direction indicator for a column header.
 *
 * Props:
 *  - columnKey: the data key this icon represents
 *  - sortConfig: { key, direction } from Redux state
 */
function SortIcon({ columnKey, sortConfig }) {
    const isActive = sortConfig.key === columnKey

    return (
        <span className="sort-icon" aria-label="Sort indicator">
            {isActive && sortConfig.direction === 'asc' && ' ▲'}
            {isActive && sortConfig.direction === 'desc' && ' ▼'}
            {!isActive && ' ⇅'}
        </span>
    )
}

export default SortIcon
