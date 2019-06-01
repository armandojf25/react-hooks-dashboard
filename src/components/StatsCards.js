import React from 'react';
import useApi from '../hooks/useApi';
import { generateStats } from '../data';

function StatsCards({ dateRange }) {
  const { data: stats, loading } = useApi(() => generateStats(dateRange), [dateRange]);

  if (loading || !stats) return <div className="stats-grid"><p>Loading...</p></div>;

  return (
    <div className="stats-grid">
      {stats.map((stat, i) => (
        <div key={i} className="stat-card">
          <span className="stat-icon">{stat.icon}</span>
          <div>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
            <p className={`stat-change ${stat.change >= 0 ? 'positive' : 'negative'}`}>
              {stat.change >= 0 ? '↑' : '↓'} {Math.abs(stat.change)}%
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
