import { formatMoney } from '../../utils/formatters';
import styles from './SummaryCards.module.css';

export default function SummaryCards({ totals }) {
  return (
    <ul className={styles.cards}>
      <li className={styles.card}>
        <p className={styles.label}>Баланс</p>
        <p className={`${styles.value} ${totals.balance >= 0 ? styles.income : styles.expense}`}>
          {formatMoney(totals.balance)}
        </p>
      </li>
      <li className={styles.card}>
        <p className={styles.label}>Доходы</p>
        <p className={`${styles.value} ${styles.income}`}>{formatMoney(totals.income)}</p>
      </li>
      <li className={styles.card}>
        <p className={styles.label}>Расходы</p>
        <p className={`${styles.value} ${styles.expense}`}>{formatMoney(totals.expense)}</p>
      </li>
    </ul>
  );
}
