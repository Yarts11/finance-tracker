import { useState } from 'react';
import { CATEGORIES, STATUS_OPTIONS } from '../../utils/constants';
import styles from './TransactionForm.module.css';

export default function TransactionForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: values.title.trim(),
      type: values.type,
      category: values.category,
      amount: Number(values.amount),
      date: values.date,
      status: values.status,
      note: values.note.trim(),
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="tx-title">Название</label>
        <input
          id="tx-title"
          type="text"
          name="title"
          value={values.title}
          onChange={handleChange}
          required
        />
      </div>

      <fieldset className={styles.types}>
        <legend>Тип операции</legend>
        <label>
          <input
            type="radio"
            name="type"
            value="expense"
            checked={values.type === 'expense'}
            onChange={handleChange}
          />{' '}
          Расход
        </label>
        <label>
          <input
            type="radio"
            name="type"
            value="income"
            checked={values.type === 'income'}
            onChange={handleChange}
          />{' '}
          Доход
        </label>
      </fieldset>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="tx-amount">Сумма, ₽</label>
          <input
            id="tx-amount"
            type="number"
            step="0.01"
            min="0.01"
            name="amount"
            value={values.amount}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="tx-date">Дата</label>
          <input
            id="tx-date"
            type="date"
            name="date"
            value={values.date}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="tx-category">Категория</label>
          <select
            id="tx-category"
            name="category"
            value={values.category}
            onChange={handleChange}
            required
          >
            <option value="">Выберите категорию</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="tx-status">Статус</label>
          <select id="tx-status" name="status" value={values.status} onChange={handleChange}>
            {STATUS_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="tx-note">Комментарий / заметка</label>
        <textarea id="tx-note" rows="3" name="note" value={values.note} onChange={handleChange} />
      </div>

      <div className={styles.actions}>
        <button type="submit">{submitLabel}</button>
        {onCancel && (
          <button type="button" data-variant="secondary" onClick={onCancel}>
            Отмена
          </button>
        )}
      </div>
    </form>
  );
}
