import { formatMoney, formatPercent } from '../../utils/formatters';
import { EmptyState } from '../StatusView/StatusView';
import styles from './CategoryList.module.css';

export default function CategoryList({ title, items, variant }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {items.length === 0 ? (
        <EmptyState message="Нет данных" hint="Проведённых операций этого типа пока нет" />
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.category} className={styles.item}>
              <div className={styles.row}>
                <span className={styles.category}>{item.category}</span>
                <span>
                  {formatMoney(item.total)} · {formatPercent(item.percent)}
                </span>
              </div>
              <div className={styles.bar}>
                <div
                  className={`${styles.fill} ${styles[variant]}`}
                  style={{ width: `${item.percent}%` }}
                />
              </div>
              <p className={styles.count}>Операций: {item.count}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
