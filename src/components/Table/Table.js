import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setGlobalFilter,
  setSortConfig,
  setCurrentPage,
  setFilteredData,
} from '../../store/slices/tableSlice';
import { exportToExcel } from '../../utils/excelExport';
import './Table.css';

const Table = () => {
  const dispatch = useDispatch();
  const { data, filteredData, currentPage, itemsPerPage, sortConfig, globalFilter } = useSelector(
    (state) => state.table
  );

  // Apply global filter and sorting
  useEffect(() => {
    let filtered = [...data];

    // Apply global filter
    if (globalFilter) {
      const filterLower = globalFilter.toLowerCase();
      filtered = filtered.filter((item) =>
        Object.values(item).some((value) =>
          value !== null && value !== undefined && String(value).toLowerCase().includes(filterLower)
        )
      );
    }

    // Apply sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        if (typeof aValue === 'boolean') {
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        }

        const aStr = String(aValue).toLowerCase();
        const bStr = String(bValue).toLowerCase();

        if (sortConfig.direction === 'asc') {
          return aStr > bStr ? 1 : aStr < bStr ? -1 : 0;
        } else {
          return aStr < bStr ? 1 : aStr > bStr ? -1 : 0;
        }
      });
    }

    dispatch(setFilteredData(filtered));
  }, [data, globalFilter, sortConfig, dispatch]);

  // Handle sort
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    } else if (sortConfig.key === key && sortConfig.direction === 'desc') {
      // Toggle: if already sorted desc, remove sort
      dispatch(setSortConfig({ key: null, direction: 'asc' }));
      return;
    }
    dispatch(setSortConfig({ key, direction }));
  };

  // Get paginated data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage, itemsPerPage]);

  // Calculate total pages
  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));

  // Ensure current page is valid
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      dispatch(setCurrentPage(totalPages));
    }
  }, [totalPages, currentPage, dispatch]);

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      dispatch(setCurrentPage(newPage));
    }
  };

  // Handle Excel export
  const handleExportExcel = () => {
    exportToExcel(filteredData, 'account_data');
  };

  // Get sort icon
  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return '⇅';
    }
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  const columns = [
    { key: 'name', label: 'Account Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone No.' },
    { key: 'website', label: 'Website' },
    { key: 'industry', label: 'Industry' },
    { key: 'status', label: 'Account Status' },
    { key: 'remark', label: 'Remark' },
  ];

  return (
    <div className="table-container">
      <div className="table-header">
        <h2>Account Lists</h2>
        <p className="subtitle">Here's a list of your accounts.</p>
        <div className="table-controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search Here..."
              value={globalFilter}
              onChange={(e) => dispatch(setGlobalFilter(e.target.value))}
              className="search-input"
            />
          </div>
          <button onClick={handleExportExcel} className="excel-export-btn">
            Export to Excel
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} onClick={() => handleSort(column.key)} className="sortable">
                  <div className="th-content">
                    <span>{column.label}</span>
                    <span className="sort-icon">{getSortIcon(column.key)}</span>
                  </div>
                </th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="no-data">
                  No data found
                </td>
              </tr>
            ) : (
              paginatedData.map((row) => (
                <tr key={row.id}>
                  <td>{row.name || '-'}</td>
                  <td>{row.email || '-'}</td>
                  <td>{row.phone || '-'}</td>
                  <td>{row.website || '-'}</td>
                  <td>{row.industry || '-'}</td>
                  <td>{row.status ? 'true' : 'false'}</td>
                  <td>{row.remark || '-'}</td>
                  <td>
                    <button className="action-btn">⋯</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div className="pagination-info">
          Page {currentPage} of {totalPages} | Go to page:{' '}
          <input
            type="number"
            min="1"
            max={totalPages}
            value={currentPage}
            onChange={(e) => handlePageChange(parseInt(e.target.value) || 1)}
            className="page-input"
          />
        </div>
        <div className="pagination-buttons">
          <button
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className="page-btn"
          >
            ≪
          </button>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="page-btn"
          >
            ‹
          </button>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="page-btn"
          >
            ›
          </button>
          <button
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="page-btn"
          >
            ≫
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;

