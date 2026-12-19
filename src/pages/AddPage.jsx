import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TransactionForm from '../components/TransactionForm/TransactionForm';
import { useFinance } from '../context/FinanceContext';
import { getTodayIso } from '../utils/formatters';

function createInitialValues() {
  return {
    title: '',
    type: 'expense',
    category: '',
    amount: '',
    date: getTodayIso(),
    status: 'completed',
    note: '',
  };
}

export default function AddPage() {
  const navigate = useNavigate();
  const { addTransaction } = useFinance();
  const [initialValues] = useState(createInitialValues);

  const handleSubmit = (values) => {
    addTransaction(values);
    navigate('/');
  };

  return (
    <div>
      <h1>Новая операция</h1>
      <TransactionForm
        initialValues={initialValues}
        submitLabel="Добавить операцию"
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </div>
  );
}
