import { useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { SEED_TRANSACTIONS } from '../../api/seedData';
import { calculateTotals } from '../../utils/calculations';
import { formatMoney } from '../../utils/formatters';
import styles from './Layout.module.css';

const NAV_ITEMS = [{ to: '/', label: 'Дашборд', end: true }];

export default function Layout() {
  const totals = useMemo(() => calculateTotals(SEED_TRANSACTIONS), []);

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
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>Учебный проект «Мои финансы».</footer>
    </div>
  );
}
