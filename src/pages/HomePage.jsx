import { useEffect, useMemo, useState } from 'react';
import { fetchTransactions } from '../api/client';
import FilterBar from '../components/FilterBar/FilterBar';
import SummaryCards from '../components/SummaryCards/SummaryCards';
import { EmptyState, ErrorState, Loader } from '../components/StatusView/StatusView';
import TransactionCard from '../components/TransactionCard/TransactionCard';
import { useFinance } from '../context/FinanceContext';
import { useDebounce } from '../hooks/useDebounce';
import { calculateTotals } from '../utils/calculations';
import { applyFilters } from '../utils/filters';
import { validateAmountRange } from '../utils/validators';
import styles from './HomePage.module.css';

const INITIAL_FILTERS = {
  query: '',
  type: 'all',
  category: 'all',
  status: 'all',
  minAmount: '',
  maxAmount: '',
};

export default function HomePage() {
  const { transactions } = useFinance();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [matchedIds, setMatchedIds] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const debouncedQuery = useDebounce(filters.query.trim(), 300);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');

    fetchTransactions({ query: debouncedQuery, signal: controller.signal })
      .then((items) => {
        setMatchedIds(new Set(items.map((item) => item.id)));
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Не удалось загрузить операции');
        setStatus('error');
      });

    return () => controller.abort();
  }, [debouncedQuery, reloadKey]);

  const rangeErrors = useMemo(
    () => validateAmountRange(filters.minAmount, filters.maxAmount),
    [filters.minAmount, filters.maxAmount]
  );
  const hasRangeError = Boolean(rangeErrors.min || rangeErrors.max);

  const visibleTransactions = useMemo(
    () =>
      applyFilters(transactions, {
        matchedIds,
        type: filters.type,
        category: filters.category,
        status: filters.status,
        minAmount: hasRangeError ? '' : filters.minAmount,
        maxAmount: hasRangeError ? '' : filters.maxAmount,
      }),
    [transactions, matchedIds, filters, hasRangeError]
  );

  const totals = useMemo(() => calculateTotals(visibleTransactions), [visibleTransactions]);

  const handleChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => setFilters(INITIAL_FILTERS);

  return (
    <div className={styles.dashboard}>
      <div className={styles.title}>
        <h1>Дашборд операций</h1>
        <p className={styles.subtitle}>
          Сводка считается по проведённым операциям из текущей выборки.
        </p>
      </div>

      <section className={styles.summary} aria-label="Сводка по выборке">
        <SummaryCards totals={totals} />
      </section>

      <aside className={styles.filters} aria-label="Фильтры">
        <FilterBar
          filters={filters}
          rangeErrors={rangeErrors}
          onChange={handleChange}
          onReset={handleReset}
        />
      </aside>

      <section className={styles.feed} aria-labelledby="feed-title">
        <h2 id="feed-title">
          Лента операций
          {status === 'success' && (
            <span className={styles.count}> ({visibleTransactions.length})</span>
          )}
        </h2>

        {status === 'loading' && <Loader label="Загружаем операции..." />}

        {status === 'error' && (
          <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
        )}

        {status === 'success' && visibleTransactions.length === 0 && (
          <EmptyState
            message="Операции не найдены"
            hint="Измените запрос или сбросите фильтры"
            action={
              <button type="button" onClick={handleReset}>
                Сбросить фильтры
              </button>
            }
          />
        )}

        {status === 'success' && visibleTransactions.length > 0 && (
          <ul className={styles.list}>
            {visibleTransactions.map((transaction) => (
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
