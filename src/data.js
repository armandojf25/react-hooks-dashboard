const delay = (ms) => new Promise(r => setTimeout(r, ms));

export async function generateStats(range) {
  await delay(300);
  const mult = range === '1y' ? 12 : range === '90d' ? 3 : range === '30d' ? 1 : 0.25;
  return [
    { icon: '💰', label: 'Revenue', value: '$' + Math.round(42000 * mult).toLocaleString(), change: 12.5 },
    { icon: '📦', label: 'Orders', value: Math.round(385 * mult).toLocaleString(), change: 8.2 },
    { icon: '👥', label: 'Customers', value: Math.round(1200 * mult).toLocaleString(), change: -2.1 },
    { icon: '📈', label: 'Growth', value: '23%', change: 5.8 },
  ];
}

export async function generateSalesData(range) {
  await delay(400);
  const n = range === '7d' ? 7 : range === '30d' ? 30 : range === '90d' ? 12 : 12;
  const labels = Array.from({length: n}, (_, i) => `Day ${i + 1}`);
  const values = Array.from({length: n}, () => Math.round(Math.random() * 5000 + 1000));
  return { labels, values };
}

export async function generateTrafficData() {
  await delay(200);
  return { labels: ['Direct', 'Social', 'Organic', 'Referral', 'Email'], values: [35, 25, 20, 12, 8] };
}

export async function generateTableData() {
  await delay(300);
  const products = ['Widget Pro', 'Dashboard Kit', 'API License', 'Support Plan', 'Cloud Storage'];
  const statuses = ['completed', 'pending', 'cancelled'];
  return Array.from({length: 15}, (_, i) => ({
    date: `2019-0${Math.min(7, Math.floor(i/2)+5)}-${String(i+1).padStart(2,'0')}`,
    product: products[i % products.length],
    amount: (Math.random() * 500 + 50).toFixed(2),
    status: statuses[i % 3],
  }));
}
