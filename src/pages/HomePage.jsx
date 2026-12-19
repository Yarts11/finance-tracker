import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import SummaryCards from '../components/SummaryCards/SummaryCards';
import { EmptyState } from '../components/StatusView/StatusView';
import TransactionCard from '../components/TransactionCard/TransactionCard';
import { useFinance } from '../context/FinanceContext';
import { calculateTotals } from '../utils/calculations';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { transactions } = useFinance();

  const sorted = useMemo(
    () => [...transactions].sort((a, b) => b.date.localeCompare(a.date)),
    [transactions]
  );
  const totals = useMemo(() => calculateTotals(sorted), [sorted]);

  return (
    <div className={styles.dashboard}>
      <div className={styles.title}>
        <h1>Дашборд операций</h1>
        <p className={styles.subtitle}>Сводка считается по проведённым операциям.</p>
      </div>

      <section className={styles.summary} aria-label="Сводка">
        <SummaryCards totals={totals} />
      </section>

      <section className={styles.feed} aria-labelledby="feed-title">
        <h2 id="feed-title">Лента операций</h2>
        {sorted.length === 0 ? (
          <EmptyState
            message="Операций пока нет"
            hint="Добавьте первую операцию"
            action={<Link to="/add">Добавить операцию</Link>}
          />
        ) : (
          <ul className={styles.list}>
            {sorted.map((transaction) => (
              <li key={transaction.id}>
                <TransactionCard transaction={transaction} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
