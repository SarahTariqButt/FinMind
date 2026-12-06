import React, { useState } from 'react';
import { Screen, Card, Amount, Field, Small, Button } from './ScreenKit';
export default function IncomeScreen({
  go,
  page,
  income,
  rawIncome,
  saveIncome
}) {
  const setup = page === 'incomeSetup',
    view = page === 'incomeView';
  const [amount, setAmount] = useState(setup ? '' : rawIncome);
  return <Screen title={setup ? 'Add Monthly Income' : view ? 'Monthly Income' : 'Edit Monthly Income'} go={go}><Card balance><Amount label="Monthly Income" value={income} /></Card>{view ? <><Card><Field label="Month" initial="December 2026" readOnly /><Small>Your saved monthly income. You can update it anytime.</Small></Card><Button onPress={() => go('incomeEdit')}>Edit Monthly Income</Button></> : <><Card>{setup && <Field label="Month" initial="December 2026" readOnly />}<Field label="Enter Monthly Income" placeholder="Enter amount in PKR" type="number" value={amount} onChangeText={setAmount} /><Small>You can update your monthly income anytime. Previous monthly records remain unchanged.</Small></Card><Button disabled={!amount.trim() || !/^\d+(\.\d{0,2})?$/.test(amount)} onPress={() => saveIncome(amount)}>{setup ? 'Get Started' : 'Save Changes'}</Button></>}</Screen>;
}
