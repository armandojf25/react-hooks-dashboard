import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import useApi from '../hooks/useApi';
import { generateTrafficData } from '../data';

function TrafficChart({ dateRange }) {
  const { data, loading } = useApi(() => generateTrafficData(dateRange), [dateRange]);

  if (loading || !data) return <div className="chart-card"><p>Loading...</p></div>;

  const chartData = {
    labels: data.labels,
    datasets: [{ data: data.values, backgroundColor: ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b'] }]
  };

  return (
    <div className="chart-card">
      <h3>Traffic Sources</h3>
      <Doughnut data={chartData} />
    </div>
  );
}

export default TrafficChart;
