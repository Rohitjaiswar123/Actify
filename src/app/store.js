import { configureStore } from '@reduxjs/toolkit'
import tableReducer from '../features/table/tableSlice'

/**
 * Redux store configuration using Redux Toolkit's configureStore.
 * The table slice manages all table-related state: data, filtering, sorting.
 */
export const store = configureStore({
    reducer: {
        table: tableReducer,
    },
})
