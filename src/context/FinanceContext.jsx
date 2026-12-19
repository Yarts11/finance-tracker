import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SEED_TRANSACTIONS } from '../api/seedData';
import { loadTransactions, saveTransactions } from '../utils/storage';

const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => loadTransactions());

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const addTransaction = useCallback((data) => {
    const id = `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setTransactions((prev) => [{ ...data, id }, ...prev]);
    return id;
  }, []);

  const updateTransaction = useCallback((id, data) => {
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === id ? { ...transaction, ...data, id } : transaction
      )
    );
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((transaction) => transaction.id !== id));
  }, []);

  const resetData = useCallback(() => {
    setTransactions(SEED_TRANSACTIONS);
  }, []);

  const value = useMemo(
    () => ({ transactions, addTransaction, updateTransaction, deleteTransaction, resetData }),
    [transactions, addTransaction, updateTransaction, deleteTransaction, resetData]
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance нужно вызывать внутри FinanceProvider');
  }
  return context;
}
