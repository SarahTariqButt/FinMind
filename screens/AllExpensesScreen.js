import React from 'react';
import { Screen, Button } from './ScreenKit';
import { RecentExpenses } from './ExpensesScreen';
export default function AllExpensesScreen({
  go
}) {
  return <Screen title="All Expenses" go={go}><RecentExpenses go={go} /><Button onPress={() => go('addExpense')}>+ Add Expense</Button></Screen>;
}
