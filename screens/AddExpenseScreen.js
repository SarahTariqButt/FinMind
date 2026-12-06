import React from 'react';
import { Screen, Card, Field, T, Chips, Button } from './ScreenKit';
export default function AddExpenseScreen({
  go,
  page
}) {
  const edit = page === 'editExpense';
  return <Screen title={edit ? 'Edit Expense' : 'Add Expense'} go={go}><Card><Field label="Expense Name" placeholder="What did you spend on?" initial={edit ? 'Groceries' : ''} /><Field label="Amount" placeholder="Enter amount" initial={edit ? '4200' : ''} type="number" /><T bold>Category</T><Chips items={['Food', 'Bills', 'Transport', 'Shopping']} /><Field label="Date" initial="2026-12-06" /></Card><Button onPress={() => go('expenses')}>{edit ? 'Save Changes' : 'Save Expense'}</Button></Screen>;
}
