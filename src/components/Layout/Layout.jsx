import { useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useFinance } from '../../context/FinanceContext';
import { calculateTotals } from '../../utils/calculations';
import { formatMoney } from '../../utils/formatters';
import styles from './Layout.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Дашборд', end: true },
  { to: '/add', label: 'Добавить операцию', end: false },
  { to: '/analytics', label: 'Аналитика', end: false },
];

export default function Layout() {
  const { transactions, resetData } = useFinance();
  const totals = useMemo(() => calculateTotals(transactions), [transactions]);

  const handleReset = () => {
    if (window.confirm('Сбросить все данные и вернуть демонстрационные операции?')) {
      resetData();
    }
  };

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <p className={styles.brand}>Мои финансы</p>
        <nav className={styles.nav} aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <aside className={styles.sidebar} aria-label="Общий баланс">
        <h2 className={styles.sidebarTitle}>Общий баланс</h2>
        <p className={`${styles.balance} ${totals.balance >= 0 ? styles.income : styles.expense}`}>
          {formatMoney(totals.balance)}
        </p>
        <dl className={styles.totals}>
          <div className={styles.totalRow}>
            <dt>Доходы</dt>
            <dd className={styles.income}>{formatMoney(totals.income)}</dd>
          </div>
          <div className={styles.totalRow}>
            <dt>Расходы</dt>
            <dd className={styles.expense}>{formatMoney(totals.expense)}</dd>
          </div>
        </dl>
        <button type="button" data-variant="secondary" onClick={handleReset}>
          Сбросить данные
        </button>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        Учебный проект «Мои финансы». Данные хранятся в localStorage браузера.
      </footer>
    </div>
  );
}
