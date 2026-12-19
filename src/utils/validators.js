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
