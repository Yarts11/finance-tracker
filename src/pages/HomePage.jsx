import { SEED_TRANSACTIONS } from '../api/seedData';
import { formatDate, formatMoney } from '../utils/formatters';

export default function HomePage() {
  return (
    <div>
      <h1>Операции</h1>
      <ul>
        {SEED_TRANSACTIONS.map((transaction) => (
          <li key={transaction.id}>
            {transaction.title}: {transaction.type === 'income' ? '+' : '−'}
            {formatMoney(transaction.amount)} ({formatDate(transaction.date)})
          </li>
        ))}
      </ul>
    </div>
  );
}
