import React, { useState } from 'react';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import SalesChart from './components/SalesChart';
import TrafficChart from './components/TrafficChart';
import DataTable from './components/DataTable';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [dateRange, setDateRange] = useState('7d');

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Header darkMode={darkMode} onToggleDark={() => setDarkMode(!darkMode)} />
      <main className="container">
        <div className="date-filter">
          {['7d', '30d', '90d', '1y'].map(range => (
            <button key={range} className={`btn ${dateRange === range ? 'active' : ''}`}
              onClick={() => setDateRange(range)}>{range}</button>
          ))}
        </div>
        <StatsCards dateRange={dateRange} />
        <div className="charts-grid">
          <SalesChart dateRange={dateRange} />
          <TrafficChart dateRange={dateRange} />
        </div>
        <DataTable dateRange={dateRange} />
      </main>
    </div>
  );
}

export default App;
