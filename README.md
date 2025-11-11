# Actufy React Table Task

A comprehensive React application featuring a data table with filtering, sorting, pagination, and Excel export functionality. Built with Redux Toolkit for state management and React Hook Form for form validation.

## Features

### Table Component
- **Pagination**: Displays 10 entries per page with navigation controls
- **Global Filtering**: Search across all columns simultaneously
- **Column Sorting**: Click column headers to sort in ascending/descending order
- **Excel Export**: Download filtered data as Excel file (exports only filtered data when filters are applied)
- **Mobile Responsive**: Fully responsive design for all device sizes

### Form Component
- **React Hook Form**: Form validation using React Hook Form
- **Field Validation**: 
  - Account Name: Required, 2-100 characters
  - Email: Required, valid email format
  - Phone: Required, 10-15 digits
  - Website: Optional, valid URL format
  - Industry: Optional, max 100 characters
  - Account Status: Required (true/false)
  - Remark: Optional, max 500 characters
- **Error Messages**: Display validation errors for each field
- **Redux Integration**: New records are added to Redux store and appear in the table

### State Management
- **Redux Toolkit**: Global state management for table data
- **Persistent State**: Table data persists across navigation
- **Filtered Data**: Maintains filtered and sorted data separately from source data

## Tech Stack

- **React** 18.2.0
- **Redux Toolkit** 1.9.7
- **React Router** 6.20.0
- **React Hook Form** 7.48.2
- **XLSX** 0.18.5 (for Excel export)
- **CSS3** (for styling)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd actufy-react-table-task
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
actufy-react-table-task/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Table/
│   │   │   ├── Table.js
│   │   │   └── Table.css
│   │   └── Form/
│   │       ├── AccountForm.js
│   │       └── AccountForm.css
│   ├── store/
│   │   ├── store.js
│   │   └── slices/
│   │       └── tableSlice.js
│   ├── utils/
│   │   └── excelExport.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Usage

### Viewing the Table
1. Navigate to the home page (`/`) to see the account table
2. Use the search bar to filter data across all columns
3. Click column headers to sort data (ascending/descending)
4. Use pagination controls to navigate between pages
5. Click "Export to Excel" to download filtered data

### Creating New Accounts
1. Click on "Create" in the navigation bar
2. Fill in the form fields (required fields are marked with *)
3. Submit the form to add a new account
4. The new account will appear in the table on the home page

## Features in Detail

### Filtering
- Global search filters across all columns
- Case-insensitive search
- Real-time filtering as you type
- Resets to page 1 when filter changes

### Sorting
- Click once for ascending order (↑)
- Click again for descending order (↓)
- Click third time to remove sort
- Works on all columns including boolean values

### Excel Export
- Exports only the currently filtered data
- Includes all table columns
- Formatted with appropriate column widths
- File name: `account_data.xlsx`

### Mobile Responsiveness
- Responsive table with horizontal scroll on small screens
- Stacked form layout on mobile devices
- Touch-friendly buttons and inputs
- Optimized for tablets and smartphones

## Development

### Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner

### State Management

The application uses Redux Toolkit for state management. The table slice manages:
- Source data (`data`)
- Filtered data (`filteredData`)
- Current page (`currentPage`)
- Items per page (`itemsPerPage`)
- Sort configuration (`sortConfig`)
- Global filter (`globalFilter`)

### Form Validation

Form validation is handled by React Hook Form with the following rules:
- Required fields: Account Name, Email, Phone, Account Status
- Email format validation
- Phone number format validation (10-15 digits)
- URL format validation for website
- Character length limits for text fields

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for the Actufy React task assignment.

## Author

Created as part of the Actufy React development task.

