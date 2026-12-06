import React from 'react';
import { Screen, Card, Amount, Section, Item } from './ScreenKit';
export default function ContributionHistoryScreen({
  go
}) {
  return <Screen title="Savings History" go={go}><Card><Amount label="Total Contributions" value="18,000" /></Card><Section title="Contribution History" /><Card><Item name="savings" title="New Laptop" subtitle="Dec 3, 2026" value="+ Rs. 10,000" /><Item name="savings" title="Emergency Fund" subtitle="Dec 1, 2026" value="+ Rs. 5,000" /><Item name="savings" title="Vacation" subtitle="Nov 28, 2026" value="+ Rs. 3,000" /></Card></Screen>;
}
