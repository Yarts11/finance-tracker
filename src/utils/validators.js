import { CATEGORIES, NOTE_MAX_LENGTH, TITLE_MAX_LENGTH } from './constants';

export function validateTitle(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Введите название операции';
  if (trimmed.length > TITLE_MAX_LENGTH) {
    return `Название не длиннее ${TITLE_MAX_LENGTH} символов`;
  }
  return '';
}

export function validateAmount(value) {
  const raw = String(value).trim();
  if (!raw) return 'Укажите сумму';
  const amount = Number(raw.replace(',', '.'));
  if (Number.isNaN(amount)) return 'Сумма должна быть числом';
  if (amount <= 0) return 'Сумма должна быть больше нуля';
  return '';
}

export function validateDate(value) {
  if (!value) return 'Укажите дату операции';
  if (Number.isNaN(Date.parse(value))) return 'Некорректная дата';
  return '';
}

export function validateCategory(value) {
  return CATEGORIES.includes(value) ? '' : 'Выберите категорию';
}

export function validateNote(value) {
  if (value.length > NOTE_MAX_LENGTH) {
    return `Заметка не длиннее ${NOTE_MAX_LENGTH} символов (сейчас ${value.length})`;
  }
  return '';
}

export function validateTransactionForm(values) {
  return {
    title: validateTitle(values.title),
    amount: validateAmount(values.amount),
    date: validateDate(values.date),
    category: validateCategory(values.category),
    note: validateNote(values.note),
  };
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}

export function validateAmountRange(minValue, maxValue) {
  const errors = { min: '', max: '' };
  const min = minValue === '' ? null : Number(minValue);
  const max = maxValue === '' ? null : Number(maxValue);

  if (min !== null && (Number.isNaN(min) || min < 0)) {
    errors.min = 'Сумма не может быть отрицательной';
  }
  if (max !== null && (Number.isNaN(max) || max < 0)) {
    errors.max = 'Сумма не может быть отрицательной';
  }
  if (!errors.min && !errors.max && min !== null && max !== null && min > max) {
    errors.min = 'Сумма «от» не может быть больше суммы «до»';
    errors.max = 'Сумма «до» не может быть меньше суммы «от»';
  }

  return errors;
}
