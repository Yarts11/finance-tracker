import { SEED_TRANSACTIONS } from '../api/seedData';

export const STORAGE_KEY = 'finance-transactions';

export function readStoredTransactions() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function loadTransactions() {
  return readStoredTransactions() ?? SEED_TRANSACTIONS;
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    console.warn('Не удалось сохранить данные в localStorage');
  }
}
