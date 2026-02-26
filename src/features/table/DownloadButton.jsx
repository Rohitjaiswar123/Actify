import { useSelector } from 'react-redux'
import * as XLSX from 'xlsx'

/**
 * DownloadButton — Exports table data as an Excel (.xlsx) file.
 *
 * KEY REQUIREMENT: If filters are applied, only the filtered data is exported.
 * Otherwise, the full dataset is exported.
 */
function DownloadButton() {
    const filteredData = useSelector((state) => state.table.filteredData)
    const allData = useSelector((state) => state.table.allData)
    const searchTerm = useSelector((state) => state.table.searchTerm)

    const isFiltered = searchTerm.trim() !== ''
    const dataToExport = filteredData

    function handleDownload() {
        if (dataToExport.length === 0) {
            alert('No data to download!')
            return
        }

        // Create a worksheet from the data
        const worksheet = XLSX.utils.json_to_sheet(dataToExport)

        // Create a workbook and append the worksheet
        const workbook = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Employee Data')

        // Generate the file name based on filter state
        const fileName = isFiltered
            ? `employee_data_filtered_${dataToExport.length}_records.xlsx`
            : `employee_data_all_${allData.length}_records.xlsx`

        // Trigger download
        XLSX.writeFile(workbook, fileName)
    }

    return (
        <button className="download-btn" onClick={handleDownload} id="download-excel">
            <span className="download-icon">📥</span>
            {isFiltered
                ? `Download Filtered (${dataToExport.length})`
                : `Download All (${allData.length})`}
        </button>
    )
}

export default DownloadButton
