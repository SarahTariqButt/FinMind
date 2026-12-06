import React from 'react';
import { Screen, Card, Field, T, Chips, Button } from './ScreenKit';
import { goalIcons } from './data';
export default function AddGoalScreen({
  go,
  page
}) {
  const edit = page === 'editGoal';
  return <Screen title={edit ? 'Edit Goal' : 'Add Goal'} go={go}><Card><Field label="Goal Name" placeholder="e.g. New Laptop" initial={edit ? 'New Laptop' : ''} /><Field label="Target Amount" placeholder="Enter target amount" initial={edit ? '100000' : ''} type="number" /><T bold>Choose an icon</T><Chips items={goalIcons} icons initial={11} /></Card><Button onPress={() => go('savings')}>{edit ? 'Save Changes' : 'Create Goal'}</Button></Screen>;
}
