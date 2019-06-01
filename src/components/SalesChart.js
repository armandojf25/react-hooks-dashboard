import React from 'react';
import { Line } from 'react-chartjs-2';
import useApi from '../hooks/useApi';
import { generateSalesData } from '../data';

function SalesChart({ dateRange }) {
  const { data, loading } = useApi(() => generateSalesData(dateRange), [dateRange]);

  if (loading || !data) return <div className="chart-card"><p>Loading chart...</p></div>;

  const chartData = {
    labels: data.labels,
    datasets: [{
      label: 'Revenue',
      data: data.values,
      borderColor: '#4e73df',
      backgroundColor: 'rgba(78, 115, 223, 0.1)',
      fill: true,
      tension: 0.4,
    }]
  };

  return (
    <div className="chart-card">
      <h3>Revenue</h3>
      <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
    </div>
  );
}

export default SalesChart;
