import { useSelector, useDispatch } from 'react-redux'
import { setSearchTerm } from './tableSlice'

/**
 * SearchBar — Global search input that filters across all table columns.
 * Dispatches the search term to Redux on every keystroke.
 */
function SearchBar() {
    const dispatch = useDispatch()
    const searchTerm = useSelector((state) => state.table.searchTerm)

    return (
        <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
                type="text"
                id="global-search"
                placeholder="Search across all columns..."
                value={searchTerm}
                onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                className="search-input"
                aria-label="Global search"
            />
            {searchTerm && (
                <button
                    className="search-clear"
                    onClick={() => dispatch(setSearchTerm(''))}
                    aria-label="Clear search"
                >
                    ✕
                </button>
            )}
        </div>
    )
}

export default SearchBar
