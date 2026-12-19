import { CATEGORIES, STATUS_OPTIONS, TYPE_OPTIONS } from '../../utils/constants';
import styles from './FilterBar.module.css';

export default function FilterBar({ filters, rangeErrors, onChange, onReset }) {
  const handleChange = (e) => onChange(e.target.name, e.target.value);

  return (
    <form className={styles.panel} onSubmit={(e) => e.preventDefault()} noValidate>
      <div className={styles.field}>
        <label htmlFor="filter-query">Поиск по названию и заметке</label>
        <input
          id="filter-query"
          type="search"
          name="query"
          value={filters.query}
          onChange={handleChange}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="filter-type">Тип</label>
        <select id="filter-type" name="type" value={filters.type} onChange={handleChange}>
          {TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="filter-category">Категория</label>
        <select
          id="filter-category"
          name="category"
          value={filters.category}
          onChange={handleChange}
        >
          <option value="all">Все</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="filter-status">Статус</label>
        <select id="filter-status" name="status" value={filters.status} onChange={handleChange}>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.range}>
        <div className={styles.field}>
          <label htmlFor="filter-min">Сумма от</label>
          <input
            id="filter-min"
            type="number"
            name="minAmount"
            min="0"
            value={filters.minAmount}
            onChange={handleChange}
            aria-invalid={Boolean(rangeErrors.min)}
            aria-describedby={rangeErrors.min ? 'filter-min-error' : undefined}
          />
          {rangeErrors.min && (
            <p id="filter-min-error" className={styles.error} role="alert">
              {rangeErrors.min}
            </p>
          )}
        </div>
        <div className={styles.field}>
          <label htmlFor="filter-max">Сумма до</label>
          <input
            id="filter-max"
            type="number"
            name="maxAmount"
            min="0"
            value={filters.maxAmount}
            onChange={handleChange}
            aria-invalid={Boolean(rangeErrors.max)}
            aria-describedby={rangeErrors.max ? 'filter-max-error' : undefined}
          />
          {rangeErrors.max && (
            <p id="filter-max-error" className={styles.error} role="alert">
              {rangeErrors.max}
            </p>
          )}
        </div>
      </div>

      <button type="button" data-variant="secondary" onClick={onReset}>
        Сбросить фильтры
      </button>
    </form>
  );
}
