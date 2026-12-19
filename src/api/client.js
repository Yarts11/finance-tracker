import { loadTransactions } from '../utils/storage';

const MOCK_DELAY_MS = Number(import.meta.env.VITE_API_DELAY_MS) || 400;

function createAbortError() {
  return new DOMException('Запрос отменён', 'AbortError');
}

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(createAbortError());
      return;
    }

    const onAbort = () => {
      clearTimeout(timerId);
      reject(createAbortError());
    };

    const timerId = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export async function fetchTransactions({ query = '', signal } = {}) {
  const normalized = query.trim().toLowerCase();
  console.info(`[API] fetchTransactions("${normalized}")`);

  await delay(MOCK_DELAY_MS, signal);

  if (normalized === '!error') {
    throw new Error('Не удалось загрузить операции (имитация ошибки сети)');
  }

  const all = loadTransactions();
  if (!normalized) return all;

  return all.filter(
    (transaction) =>
      transaction.title.toLowerCase().includes(normalized) ||
      (transaction.note ?? '').toLowerCase().includes(normalized)
  );
}

export async function fetchTransactionById(id, { signal } = {}) {
  console.info(`[API] fetchTransactionById("${id}")`);

  await delay(MOCK_DELAY_MS, signal);

  const found = loadTransactions().find((transaction) => transaction.id === id);
  if (!found) {
    throw new Error('Операция не найдена');
  }
  return found;
}
