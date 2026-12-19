export const CATEGORIES = [
  'Зарплата',
  'Фриланс',
  'Продукты',
  'Транспорт',
  'Жильё',
  'Здоровье',
  'Развлечения',
  'Другое',
];

export const TYPE_OPTIONS = [
  { value: 'all', label: 'Все' },
  { value: 'income', label: 'Доходы' },
  { value: 'expense', label: 'Расходы' },
];

export const STATUS_OPTIONS = [
  { value: 'all', label: 'Все' },
  { value: 'completed', label: 'Проведена' },
  { value: 'planned', label: 'Запланирована' },
];

export const TYPE_LABELS = { income: 'Доход', expense: 'Расход' };
export const STATUS_LABELS = { completed: 'Проведена', planned: 'Запланирована' };

export const NOTE_MAX_LENGTH = 180;
export const TITLE_MAX_LENGTH = 60;
