import React, { useState } from 'react';
import useApi from '../hooks/useApi';
import { generateTableData } from '../data';

function DataTable({ dateRange }) {
  const { data: rows, loading } = useApi(() => generateTableData(dateRange), [dateRange]);
  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  const handleSort = (col) => {
    if (sortBy === col) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortBy(col); setSortDir('desc'); }
  };

  if (loading || !rows) return <p>Loading table...</p>;

  const sorted = [...rows].sort((a, b) => {
    const val = a[sortBy] > b[sortBy] ? 1 : -1;
    return sortDir === 'asc' ? val : -val;
  });

  return (
    <div className="table-card">
      <h3>Recent Transactions</h3>
      <table>
        <thead><tr>
          {['date', 'product', 'amount', 'status'].map(col => (
            <th key={col} onClick={() => handleSort(col)} style={{cursor:'pointer'}}>
              {col.charAt(0).toUpperCase() + col.slice(1)} {sortBy === col ? (sortDir === 'asc' ? '↑' : '↓') : ''}
            </th>
          ))}
        </tr></thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr key={i}>
              <td>{row.date}</td><td>{row.product}</td><td>${row.amount}</td>
              <td><span className={`status ${row.status}`}>{row.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
