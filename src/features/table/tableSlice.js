import { createSlice } from '@reduxjs/toolkit'
import dummyData from '../../data/dummyData'

/**
 * Redux slice for managing table state using Redux Toolkit.
 *
 * State shape:
 * - allData: the complete dataset (source of truth)
 * - filteredData: data after applying search filter + sort
 * - searchTerm: the current global search string
 * - sortConfig: { key: string | null, direction: 'asc' | 'desc' | null }
 */

const initialState = {
    allData: dummyData,
    filteredData: dummyData,
    searchTerm: '',
    sortConfig: { key: null, direction: null },
}

/**
 * Applies search filtering across all columns (case-insensitive).
 * Then applies the current sort configuration.
 */
function applyFilterAndSort(allData, searchTerm, sortConfig) {
    // Step 1: Filter
    let result = allData
    if (searchTerm.trim() !== '') {
        const term = searchTerm.toLowerCase()
        result = allData.filter((row) =>
            Object.values(row).some((value) =>
                String(value).toLowerCase().includes(term)
            )
        )
    }

    // Step 2: Sort
    if (sortConfig.key && sortConfig.direction) {
        const { key, direction } = sortConfig
        result = [...result].sort((a, b) => {
            let aVal = a[key]
            let bVal = b[key]

            // Handle numeric comparison
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return direction === 'asc' ? aVal - bVal : bVal - aVal
            }

            // Handle string/date comparison
            aVal = String(aVal).toLowerCase()
            bVal = String(bVal).toLowerCase()
            if (aVal < bVal) return direction === 'asc' ? -1 : 1
            if (aVal > bVal) return direction === 'asc' ? 1 : -1
            return 0
        })
    }

    return result
}

const tableSlice = createSlice({
    name: 'table',
    initialState,
    reducers: {
        /**
         * Sets the global search term and re-applies filter + sort.
         */
        setSearchTerm(state, action) {
            state.searchTerm = action.payload
            state.filteredData = applyFilterAndSort(
                state.allData,
                state.searchTerm,
                state.sortConfig
            )
        },

        /**
         * Sets the sort configuration (column key + direction) and re-applies filter + sort.
         * Toggles: null → asc → desc → null
         */
        setSortConfig(state, action) {
            const key = action.payload
            let direction = 'asc'

            if (state.sortConfig.key === key) {
                if (state.sortConfig.direction === 'asc') {
                    direction = 'desc'
                } else if (state.sortConfig.direction === 'desc') {
                    direction = null
                }
            }

            state.sortConfig = { key: direction ? key : null, direction }
            state.filteredData = applyFilterAndSort(
                state.allData,
                state.searchTerm,
                state.sortConfig
            )
        },

        /**
         * Adds a new entry to the dataset (from the form).
         * Assigns a new ID automatically.
         */
        addEntry(state, action) {
            const newId =
                state.allData.length > 0
                    ? Math.max(...state.allData.map((d) => d.id)) + 1
                    : 1
            const newEntry = { id: newId, ...action.payload }
            state.allData.push(newEntry)
            state.filteredData = applyFilterAndSort(
                state.allData,
                state.searchTerm,
                state.sortConfig
            )
        },
    },
})

export const { setSearchTerm, setSortConfig, addEntry } = tableSlice.actions
export default tableSlice.reducer
