import React from 'react';
import { View } from 'react-native';
import { Screen, Card, Row, Small, Big, H2, T, Section, Item, Bar, C } from './ScreenKit';
import { cats } from './data';
export default function BudgetsScreen({
  go,
  income
}) {
  return <Screen title="Budgets" go={go}><Card balance><T bold>Monthly Income</T><Big>Rs. {income}</Big><Row><View><Small>Allocated Budget</Small><H2>Rs. 48,000</H2></View><View><Small>Monthly Savings</Small><H2>Rs. 15,000</H2></View></Row><Small>Remaining to allocate: Rs. 22,000</Small></Card><Section title="Your Categories" action="Add category" onPress={() => go('addCategory')} />{cats.map(([name, spent, budget, pct]) => <Card key={name}><Item name="budgets" title={name} subtitle={`Rs. ${spent} spent of Rs. ${budget}`} value={pct + '%'} onPress={() => go('editCategory')} /><Bar value={pct} color={name === 'Bills' ? C.red : C.green} />{name === 'Bills' && <Small style={{
        color: C.red
      }}>Budget exceeded</Small>}</Card>)}</Screen>;
}
