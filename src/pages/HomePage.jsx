import { useMemo } from 'react';
import { SEED_TRANSACTIONS } from '../api/seedData';
import SummaryCards from '../components/SummaryCards/SummaryCards';
import TransactionCard from '../components/TransactionCard/TransactionCard';
import { calculateTotals } from '../utils/calculations';
import styles from './HomePage.module.css';

export default function HomePage() {
  const sorted = useMemo(
    () => [...SEED_TRANSACTIONS].sort((a, b) => b.date.localeCompare(a.date)),
    []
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
        <ul className={styles.list}>
          {sorted.map((transaction) => (
            <li key={transaction.id}>
              <TransactionCard transaction={transaction} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
