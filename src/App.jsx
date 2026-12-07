import React from 'react';
import metrics from './metrics.json';
import transactions from './transactions.json';
import DashboardLayout from './components/DashboardLayout.jsx';

export default function App() {
  return <DashboardLayout metrics={metrics} transactions={transactions} />;
}
