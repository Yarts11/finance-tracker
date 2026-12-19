import { useState } from 'react';
import { CATEGORIES, NOTE_MAX_LENGTH, STATUS_OPTIONS } from '../../utils/constants';
import { hasErrors, validateTransactionForm } from '../../utils/validators';
import styles from './TransactionForm.module.css';

function Field({ name, label, error, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={`tx-${name}`}>{label}</label>
      {children}
      {error && (
        <p id={`tx-${name}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function TransactionForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validateTransactionForm(values);
  const noteLength = values.note.length;
  const isNoteTooLong = noteLength > NOTE_MAX_LENGTH;
  const isNoteNearLimit = noteLength >= NOTE_MAX_LENGTH - 20 && !isNoteTooLong;

  const getError = (name) => {
    const isVisible = touched[name] || submitted || (name === 'note' && isNoteTooLong);
    return isVisible ? errors[name] : '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (hasErrors(errors)) return;

    onSubmit({
      title: values.title.trim(),
      type: values.type,
      category: values.category,
      amount: Number(String(values.amount).replace(',', '.')),
      date: values.date,
      status: values.status,
      note: values.note.trim(),
    });
  };

  const fieldProps = (name) => {
    const error = getError(name);
    return {
      id: `tx-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': Boolean(error),
      'aria-describedby': error ? `tx-${name}-error` : undefined,
    };
  };

  const noteError = getError('note');

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Field name="title" label="Название" error={getError('title')}>
        <input type="text" {...fieldProps('title')} />
      </Field>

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
        <Field name="amount" label="Сумма, ₽" error={getError('amount')}>
          <input type="number" step="0.01" min="0" {...fieldProps('amount')} />
        </Field>
        <Field name="date" label="Дата" error={getError('date')}>
          <input type="date" {...fieldProps('date')} />
        </Field>
      </div>

      <div className={styles.row}>
        <Field name="category" label="Категория" error={getError('category')}>
          <select {...fieldProps('category')}>
            <option value="">Выберите категорию</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </Field>
        <Field name="status" label="Статус" error="">
          <select {...fieldProps('status')}>
            {STATUS_OPTIONS.filter((option) => option.value !== 'all').map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field name="note" label="Комментарий / заметка" error={noteError}>
        <textarea
          rows="3"
          {...fieldProps('note')}
          aria-describedby={noteError ? 'tx-note-error tx-note-counter' : 'tx-note-counter'}
        />
        <span
          id="tx-note-counter"
          className={`${styles.counter} ${
            isNoteTooLong ? styles.over : isNoteNearLimit ? styles.near : ''
          }`}
        >
          {noteLength} / {NOTE_MAX_LENGTH}
        </span>
      </Field>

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
