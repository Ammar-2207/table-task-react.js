# Quick Start Guide

## Installation and Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm start
   ```

3. **Open Browser**:
   The application will open at `http://localhost:3000`

## Features Overview

### Table Page (`/`)
- View all accounts in a paginated table (10 entries per page)
- **Search**: Use the search bar to filter data across all columns
- **Sort**: Click any column header to sort (ascending/descending)
- **Pagination**: Navigate between pages using controls at the bottom
- **Export**: Click "Export to Excel" to download filtered data

### Create Page (`/create`)
- Fill in the form to create a new account
- **Required Fields**: Account Name, Email, Phone, Account Status
- **Optional Fields**: Website, Industry, Remark
- **Validation**: Real-time validation with error messages
- After submission, you'll be redirected to the table page

## Testing the Features

### Test Filtering
1. Go to the table page
2. Type in the search box (e.g., "Freda" or "example.com")
3. See filtered results update in real-time

### Test Sorting
1. Click on "Account Name" column header
2. Click again to reverse the sort order
3. Click a third time to remove the sort

### Test Pagination
1. Navigate through pages using the arrow buttons
2. Or type a page number directly in the input field
3. Use `<<` for first page, `>>` for last page

### Test Excel Export
1. Apply a filter (optional)
2. Click "Export to Excel"
3. Check your downloads folder for `account_data.xlsx`

### Test Form Validation
1. Go to the Create page
2. Try submitting without filling required fields
3. See validation errors appear
4. Fill in invalid data (e.g., invalid email) to see error messages

## Project Structure

```
src/
├── components/
│   ├── Table/          # Table component with filtering, sorting, pagination
│   └── Form/           # Form component with validation
├── store/
│   ├── store.js        # Redux store configuration
│   └── slices/
│       └── tableSlice.js  # Table state management
├── utils/
│   └── excelExport.js  # Excel export utility
└── App.js              # Main application component
```

## Troubleshooting

### Issue: Dependencies not installing
**Solution**: Make sure you have Node.js (v14 or higher) and npm installed.

### Issue: Port 3000 already in use
**Solution**: The app will prompt you to use a different port, or you can specify one:
```bash
PORT=3001 npm start
```

### Issue: Excel export not working
**Solution**: Make sure the `xlsx` package is installed. If not, run:
```bash
npm install xlsx
```

## Next Steps

1. Review the code in `src/components/Table/Table.js` for table implementation
2. Review the code in `src/components/Form/AccountForm.js` for form validation
3. Check `src/store/slices/tableSlice.js` for state management logic
4. Customize styles in the respective CSS files
5. Add more features as needed (edit, delete, etc.)

## Support

For issues or questions, please refer to the main README.md file or create an issue in the GitHub repository.

