import React from 'react';
import { Screen, Card, Field, H2, Small, Button } from './ScreenKit';
export default function AddSavingsScreen({
  go
}) {
  return <Screen title="Add Savings" go={go}><Card><Small>Contributing to</Small><H2 green>New Laptop</H2><Field label="Savings Amount" placeholder="Enter amount" type="number" /><Field label="Date" initial="2026-12-06" /></Card><Button onPress={() => go('savings')}>Save Contribution</Button></Screen>;
}
