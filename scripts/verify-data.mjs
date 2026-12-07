import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { formatINR } from '../src/utils/formatCurrency.js';

const readJson = (relativePath) =>
  JSON.parse(readFileSync(new URL(relativePath, import.meta.url), 'utf8'));

const transactions = readJson('../src/transactions.json');
const metrics = readJson('../src/metrics.json');

const allowedStatuses = new Set(['Paid', 'Pending', 'Refunded']);
const statusCounts = transactions.reduce((counts, transaction) => {
  counts[transaction.status] = (counts[transaction.status] ?? 0) + 1;
  return counts;
}, {});
const paidTotal = transactions
  .filter((transaction) => transaction.status === 'Paid')
  .reduce((total, transaction) => total + transaction.amount, 0);

assert.equal(transactions.length, 48, 'Expected 48 transactions');
assert.equal(
  new Set(transactions.map(({ id }) => id)).size,
  transactions.length,
  'Transaction IDs must be unique',
);
assert.deepEqual(
  statusCounts,
  { Paid: 29, Pending: 10, Refunded: 9 },
  'Unexpected status counts',
);
assert.equal(paidTotal, 55073, 'Paid transaction total must be ₹55,073');

for (let index = 1; index < transactions.length; index += 1) {
  assert.ok(
    transactions[index - 1].date >= transactions[index].date,
    'Transactions must be ordered latest first',
  );
}

for (const transaction of transactions) {
  assert.match(transaction.id, /^GT-\d{5}$/, `Invalid ID: ${transaction.id}`);
  assert.match(
    transaction.date,
    /^\d{4}-\d{2}-\d{2}$/,
    `Invalid date: ${transaction.date}`,
  );
  assert.equal(
    typeof transaction.product,
    'string',
    `Invalid product for ${transaction.id}`,
  );
  assert.ok(transaction.product.length > 0, `Empty product for ${transaction.id}`);
  assert.ok(
    Number.isInteger(transaction.quantity) && transaction.quantity > 0,
    `Invalid quantity for ${transaction.id}`,
  );
  assert.ok(
    Number.isInteger(transaction.amount) && transaction.amount > 0,
    `Invalid amount for ${transaction.id}`,
  );
  assert.ok(
    allowedStatuses.has(transaction.status),
    `Invalid status for ${transaction.id}`,
  );
}

assert.deepEqual(
  metrics,
  [
    { label: 'Net sales', value: formatINR(paidTotal) },
    { label: 'Transactions', value: String(transactions.length) },
    { label: 'Paid orders', value: String(statusCounts.Paid) },
    { label: 'Pending orders', value: String(statusCounts.Pending) },
  ],
  'metrics.json does not match the supplied transaction data',
);

console.log('Data verification passed.');
console.log(`Transactions: ${transactions.length}`);
console.log(
  `Paid / Pending / Refunded: ${statusCounts.Paid} / ${statusCounts.Pending} / ${statusCounts.Refunded}`,
);
console.log(`Net sales (paid only): ${formatINR(paidTotal)}`);
console.log(
  `Date range: ${transactions[transactions.length - 1].date} to ${transactions[0].date}`,
);
