import { useMemo } from 'react';
import CategoryList from '../components/CategoryList/CategoryList';
import SummaryCards from '../components/SummaryCards/SummaryCards';
import { useFinance } from '../context/FinanceContext';
import { calculateCategorySummaries, calculateTotals } from '../utils/calculations';
import styles from './AnalyticsPage.module.css';

export default function AnalyticsPage() {
  const { transactions } = useFinance();

  const totals = useMemo(() => calculateTotals(transactions), [transactions]);
  const expenseSummaries = useMemo(
    () => calculateCategorySummaries(transactions, 'expense'),
    [transactions]
  );
  const incomeSummaries = useMemo(
    () => calculateCategorySummaries(transactions, 'income'),
    [transactions]
  );

  return (
    <div className={styles.page}>
      <div>
        <h1>Аналитика</h1>
        <p className={styles.subtitle}>Учитываются только проведённые операции.</p>
      </div>
      <SummaryCards totals={totals} />
      <div className={styles.columns}>
        <CategoryList title="Расходы по категориям" items={expenseSummaries} variant="expense" />
        <CategoryList title="Доходы по категориям" items={incomeSummaries} variant="income" />
      </div>
    </div>
  );
}
