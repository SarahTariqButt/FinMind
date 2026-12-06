import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Screen, Card, Row, Small, Big, T, Section, Item, Bar, Bubble, Button, C } from './ScreenKit';
import { transactions } from './data';
export function RecentExpenses({
  go
}) {
  return <Card>{transactions.map(([icon, name, date, amount]) => <Item key={name} name={icon} title={name} subtitle={date} value={'- Rs. ' + amount} onPress={() => go('editExpense')} />)}</Card>;
}
export default function ExpensesScreen({
  go
}) {
  const {width} = useWindowDimensions();
  const compact = width <= 375;
  return <Screen title="Expenses" go={go}><Card balance><Row style={{alignItems:"flex-start", gap:8}}><View style={{
          flex: 1, minWidth:0
        }}><Small>Total Expenses</Small><Big style={{
            fontSize: compact ? 21 : 25
          }}>Rs. 33,700</Big></View><View style={{
          flex: 1,
          borderLeftWidth: 1,
          borderColor: '#345044',
          paddingLeft: compact ? 8 : 12,
          gap: 6, minWidth:0
        }}><T bold green style={{fontSize:compact ? 13 : 15}}>✓ Within Budget</T><Small style={{fontSize:compact ? 12 : 13}}>Rs. 36,300 remaining from your monthly salary.</Small></View></Row></Card><Section title="Expense by Category" action="View Budgets" onPress={() => go('budgets')} /><Card>{[['food', 'Food', '12,000', 36, C.green], ['bag', 'Shopping', '10,000', 30, '#43b4f5'], ['expenses', 'Bills', '8,000', 24, '#f4cc62'], ['car', 'Transport', '3,700', 11, '#a78bfa']].map(([icon, name, amount, pct, color], i) => <Row key={name} style={i ? {
        borderTopWidth: 1,
        borderColor: C.border,
        paddingTop: 12
      } : null}><Bubble name={icon} color={color} style={compact?{width:39,height:39}:undefined} /><View style={{
          flex: 1, minWidth:0,
          gap: 8
        }}><Row style={{gap:6,flexWrap:"wrap"}}><T bold style={{fontSize:compact?14:15}}>{name}</T><Small style={{
              fontSize: compact?11:12
            }}>Rs. {amount} ({pct}%)</Small></Row><Bar value={pct} color={color} /></View></Row>)}</Card><Section title="Recent Expenses" action="See All" onPress={() => go('allExpenses')} /><RecentExpenses go={go} /><Button onPress={() => go('addExpense')}>+ Add Expense</Button></Screen>;
}
