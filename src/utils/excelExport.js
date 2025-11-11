import * as XLSX from 'xlsx';

/**
 * Exports data to Excel file
 * @param {Array} data - Array of objects to export
 * @param {string} fileName - Name of the Excel file (without extension)
 */
export const exportToExcel = (data, fileName = 'export') => {
  try {
    // Prepare data for Excel
    const worksheetData = data.map((item) => ({
      'Account Name': item.name || '',
      Email: item.email || '',
      'Phone No.': item.phone || '',
      Website: item.website || '',
      Industry: item.industry || '',
      'Account Status': item.status ? 'true' : 'false',
      Remark: item.remark || '',
    }));

    // Create workbook and worksheet
    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Account Data');

    // Set column widths
    const columnWidths = [
      { wch: 15 }, // Account Name
      { wch: 25 }, // Email
      { wch: 12 }, // Phone No.
      { wch: 20 }, // Website
      { wch: 25 }, // Industry
      { wch: 15 }, // Account Status
      { wch: 30 }, // Remark
    ];
    worksheet['!cols'] = columnWidths;

    // Generate Excel file and download
    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    alert('Error exporting to Excel. Please try again.');
  }
};

