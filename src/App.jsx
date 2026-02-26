import SearchBar from './features/table/SearchBar'
import DownloadButton from './features/table/DownloadButton'
import TableComponent from './features/table/TableComponent'
import DataForm from './features/form/DataForm'

/**
 * App — Root component composing the full application layout.
 * Includes: Header, Toolbar (search + download), Table, and Form.
 */
function App() {
    return (
        <div className="app">
            {/* Header */}
            <header className="app-header">
                <div className="header-content">
                    <h1 className="app-title">
                        <span className="title-icon">📊</span>
                        Employee Data Manager
                    </h1>
                    <p className="app-subtitle">
                        Search, sort, and manage employee records with ease
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="app-main">
                {/* Toolbar: Search + Download */}
                <div className="toolbar">
                    <SearchBar />
                    <DownloadButton />
                </div>

                {/* Data Table */}
                <TableComponent />

                {/* Add Employee Form */}
                <DataForm />
            </main>

            {/* Footer */}
            <footer className="app-footer">
                <p>
                    Built with React, Redux Toolkit, React Hook Form & SheetJS
                </p>
            </footer>
        </div>
    )
}

export default App
