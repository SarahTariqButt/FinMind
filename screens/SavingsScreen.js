import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Screen, Card, Row, Small, Big, T, Section, Item, Bar, Bubble, Button, C } from './ScreenKit';
import { goals } from './data';
export default function SavingsScreen({
  go
}) {
  const {
    width
  } = useWindowDimensions();
  const narrow = width <= 360;
  return <Screen title="Savings Goals" go={go}><Card balance><Row style={{
        gap: narrow ? 5 : 10
      }}><View style={{
          flex: 1,
          gap: 13
        }}><Small>Total Savings</Small><Big style={{
            fontSize: narrow ? 21 : 30
          }}>Rs. 112,000</Big><Small>Across your savings goals</Small></View><Row style={{
          gap: narrow ? 4 : 8,
          flexShrink: 0
        }}><Bubble name="target" style={{
            width: narrow ? 28 : 36,
            height: narrow ? 28 : 36,
            borderRadius: 10,
            backgroundColor: C.dark
          }} /><T style={{
            fontSize: narrow ? 11 : 13,
            color: C.muted
          }}><T bold style={{
              fontSize: 18
            }}>3</T> Active Goals</T></Row></Row></Card><Section title="Your Goals" action="History" onPress={() => go('history')} />{goals.map(([icon, name, saved, target, pct]) => <Card key={name}><Item name={icon} title={name} value={pct + '%'} /><Bar value={pct} /><Row><Small>Rs. {saved}</Small><Small>Target Rs. {target}</Small></Row><Row><Button flex onPress={() => go('addSavings')}>Add Savings</Button><Button flex secondary onPress={() => go('editGoal')}>Edit Goal</Button></Row></Card>)}<Button onPress={() => go('addGoal')}>+ Add Goal</Button></Screen>;
}
