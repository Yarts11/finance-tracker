import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { fetchTransactionById } from '../api/client';
import Badge from '../components/Badge/Badge';
import { ErrorState, Loader } from '../components/StatusView/StatusView';
import TransactionForm from '../components/TransactionForm/TransactionForm';
import { useFinance } from '../context/FinanceContext';
import { STATUS_LABELS, TYPE_LABELS } from '../utils/constants';
import { formatDate, formatMoney } from '../utils/formatters';
import styles from './DetailsPage.module.css';

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { transactions, updateTransaction, deleteTransaction } = useFinance();

  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  const backPath = location.state?.from ?? '/';

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');

    fetchTransactionById(id, { signal: controller.signal })
      .then(() => setStatus('success'))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Не удалось загрузить операцию');
        setStatus('error');
      });

    return () => controller.abort();
  }, [id, reloadKey]);

  const transaction = transactions.find((item) => item.id === id);

  const handleDelete = () => {
    if (!window.confirm('Удалить эту операцию?')) return;
    deleteTransaction(id);
    navigate(backPath, { replace: true });
  };

  const handleUpdate = (values) => {
    updateTransaction(id, values);
    setIsEditing(false);
  };

  if (status === 'loading') {
    return <Loader label="Загружаем операцию..." />;
  }

  if (status === 'error' || !transaction) {
    return (
      <div>
        <ErrorState
          message={error || 'Операция не найдена'}
          onRetry={() => setReloadKey((key) => key + 1)}
        />
        <p className={styles.homeLink}>
          <Link to="/">Вернуться на главную</Link>
        </p>
      </div>
    );
  }

  const isIncome = transaction.type === 'income';

  return (
    <article className={styles.details}>
      <button type="button" data-variant="secondary" onClick={() => navigate(backPath)}>
        ← Назад
      </button>

      <h1 className={styles.title}>{transaction.title}</h1>

      {isEditing ? (
        <TransactionForm
          initialValues={{
            title: transaction.title,
            type: transaction.type,
            category: transaction.category,
            amount: String(transaction.amount),
            date: transaction.date,
            status: transaction.status,
            note: transaction.note ?? '',
          }}
          submitLabel="Сохранить"
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <section className={styles.card} aria-label="Данные операции">
          <p className={`${styles.amount} ${isIncome ? styles.income : styles.expense}`}>
            {isIncome ? '+' : '−'}
            {formatMoney(transaction.amount)}
          </p>
          <div className={styles.badges}>
            <Badge>{TYPE_LABELS[transaction.type]}</Badge>
            <Badge variant={transaction.status === 'completed' ? 'success' : 'warning'}>
              {STATUS_LABELS[transaction.status]}
            </Badge>
          </div>
          <dl className={styles.list}>
            <div className={styles.row}>
              <dt>Категория</dt>
              <dd>{transaction.category}</dd>
            </div>
            <div className={styles.row}>
              <dt>Дата</dt>
              <dd>{formatDate(transaction.date)}</dd>
            </div>
            <div className={styles.row}>
              <dt>Заметка</dt>
              <dd>{transaction.note || '—'}</dd>
            </div>
          </dl>
          <div className={styles.actions}>
            <button type="button" onClick={() => setIsEditing(true)}>
              Редактировать
            </button>
            <button type="button" data-variant="danger" onClick={handleDelete}>
              Удалить
            </button>
          </div>
        </section>
      )}
    </article>
  );
}
