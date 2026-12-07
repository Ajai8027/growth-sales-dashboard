import React from 'react';
import MetricCard from './MetricCard.jsx';
import TransactionTable from './TransactionTable.jsx';
import './DashboardLayout.css';

export default function DashboardLayout({ metrics, transactions }) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="app-header">
        <div className="brand">
          <img
            className="brand__logo"
            src="/growth-mark.svg"
            alt=""
            width="36"
            height="36"
          />
          <div className="brand__text">
            <span className="brand__name">Growth</span>
            <span className="brand__tagline">Commerce / Admin</span>
          </div>
        </div>

        <nav className="primary-nav" aria-label="Primary">
          <span className="primary-nav__label">Sales workspace</span>
          <a className="primary-nav__link" href="#main-content" aria-current="page">
            Overview
          </a>
        </nav>
      </header>

      <main className="app-main" id="main-content" tabIndex={-1}>
        <header className="page-header">
          <h1 className="page-title">Sales overview</h1>
          <p className="page-subtitle">
            November 2026 <span aria-hidden="true">/</span> All transactions
          </p>
        </header>

        <div className="dashboard-grid">
          <section className="metrics-section" aria-labelledby="metrics-heading">
            <h2 className="sr-only" id="metrics-heading">
              Sales summary
            </h2>
            <dl className="metrics-grid">
              {metrics.map((metric) => (
                <MetricCard key={metric.label} label={metric.label} value={metric.value} />
              ))}
            </dl>
          </section>

          <section className="table-card" aria-labelledby="transactions-heading">
            <div className="table-card__header">
              <div>
                <h2 className="table-card__title" id="transactions-heading">
                  Transaction log
                </h2>
                <p className="table-card__meta">
                  {transactions.length} records <span aria-hidden="true">•</span> latest first
                </p>
              </div>
            </div>
            <TransactionTable transactions={transactions} />
          </section>
        </div>
      </main>
    </div>
  );
}
