export function applyFilters(
  transactions,
  { matchedIds, type, category, status, minAmount, maxAmount }
) {
  const min = minAmount === '' ? null : Number(minAmount);
  const max = maxAmount === '' ? null : Number(maxAmount);

  return transactions
    .filter((transaction) => {
      if (matchedIds && !matchedIds.has(transaction.id)) return false;
      if (type !== 'all' && transaction.type !== type) return false;
      if (category !== 'all' && transaction.category !== category) return false;
      if (status !== 'all' && transaction.status !== status) return false;
      if (min !== null && transaction.amount < min) return false;
      if (max !== null && transaction.amount > max) return false;
      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
