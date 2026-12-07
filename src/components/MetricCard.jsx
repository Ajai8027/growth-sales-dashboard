import React from 'react';
import './MetricCard.css';

export default function MetricCard({ label, value }) {
  return (
    <div className="metric-card">
      <dt className="metric-card__label">{label}</dt>
      <dd className="metric-card__value">{value}</dd>
    </div>
  );
}
