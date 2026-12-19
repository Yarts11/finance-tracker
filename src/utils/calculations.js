export function calculateTotals(transactions) {
  let income = 0;
  let expense = 0;

  for (const transaction of transactions) {
    if (transaction.status !== 'completed') continue;
    if (transaction.type === 'income') {
      income += transaction.amount;
    } else {
      expense += transaction.amount;
    }
  }

  return { income, expense, balance: income - expense };
}

export function calculateCategorySummaries(transactions, type) {
  const completed = transactions.filter(
    (transaction) => transaction.status === 'completed' && transaction.type === type
  );
  const total = completed.reduce((sum, transaction) => sum + transaction.amount, 0);

  const byCategory = new Map();
  for (const transaction of completed) {
    const current = byCategory.get(transaction.category) ?? {
      category: transaction.category,
      total: 0,
      count: 0,
    };
    current.total += transaction.amount;
    current.count += 1;
    byCategory.set(transaction.category, current);
  }

  return [...byCategory.values()]
    .map((item) => ({
      ...item,
      percent: total > 0 ? (item.total / total) * 100 : 0,
    }))
    .sort((a, b) => b.total - a.total);
}
