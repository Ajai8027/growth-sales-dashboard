import React, { useId } from 'react';
import { formatINR } from '../utils/formatCurrency.js';
import './TransactionTable.css';

const STATUS_CLASS = {
  Paid: 'status-badge--paid',
  Pending: 'status-badge--pending',
  Refunded: 'status-badge--refunded',
};

export default function TransactionTable({ transactions }) {
  const captionId = useId();
  const descriptionId = useId();
  const recordCount = transactions.length;

  return (
    <>
      <p className="table-hint" aria-hidden="true">
        Swipe horizontally to see all fields
      </p>
      <p className="sr-only" id={descriptionId}>
        Scrollable transaction table. On narrow screens, use the arrow keys to scroll
        horizontally and see all six columns.
      </p>
      <div
        className="table-scroll"
        role="region"
        aria-labelledby={captionId}
        aria-describedby={descriptionId}
        tabIndex={0}
      >
        <table className="tx-table">
          <caption className="sr-only" id={captionId}>
            Transaction log, {recordCount} records, latest first. Amounts are in Indian
            rupees.
          </caption>
          <thead>
            <tr>
              <th scope="col">Transaction ID</th>
              <th scope="col">Date</th>
              <th scope="col">Product</th>
              <th scope="col" className="tx-table__numeric">
                Quantity
              </th>
              <th scope="col" className="tx-table__numeric">
                Amount (INR)
              </th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <th scope="row">{transaction.id}</th>
                <td>
                  <time dateTime={transaction.date}>{transaction.date}</time>
                </td>
                <td>{transaction.product}</td>
                <td className="tx-table__numeric">{transaction.quantity}</td>
                <td className="tx-table__numeric">{formatINR(transaction.amount)}</td>
                <td>
                  <span
                    className={`status-badge ${
                      STATUS_CLASS[transaction.status] ?? 'status-badge--neutral'
                    }`}
                  >
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="table-footer">Showing all {recordCount} transactions</p>
    </>
  );
}
