import { Link, useLocation } from 'react-router-dom';
import { STATUS_LABELS } from '../../utils/constants';
import { formatDate, formatMoney } from '../../utils/formatters';
import Badge from '../Badge/Badge';
import styles from './TransactionCard.module.css';

export default function TransactionCard({ transaction }) {
  const location = useLocation();
  const isIncome = transaction.type === 'income';

  return (
    <article className={styles.card}>
      <div className={styles.info}>
        <h3 className={styles.title}>
          <Link
            to={`/transaction/${transaction.id}`}
            state={{ from: `${location.pathname}${location.search}` }}
          >
            {transaction.title}
          </Link>
        </h3>
        <div className={styles.meta}>
          <Badge>{transaction.category}</Badge>
          <Badge variant={transaction.status === 'completed' ? 'success' : 'warning'}>
            {STATUS_LABELS[transaction.status]}
          </Badge>
          <span className={styles.date}>{formatDate(transaction.date)}</span>
        </div>
      </div>
      <p className={`${styles.amount} ${isIncome ? styles.income : styles.expense}`}>
        {isIncome ? '+' : '−'}
        {formatMoney(transaction.amount)}
      </p>
    </article>
  );
}
