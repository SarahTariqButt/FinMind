import React from 'react';
import { View } from 'react-native';
import { Screen, Card, Row, Avatar, H2, Small, Section, Item, Button, T, Center } from './ScreenKit';
export default function ProfileScreen({
  go,
  income,
  page
}) {
  if (page === 'logout') return <Screen title="FinMind" go={go}><Card><H2>Log Out?</H2><T muted>Are you sure you want to log out of your FinMind account?</T><Button onPress={() => go('login')}>Log Out</Button><Button secondary onPress={() => go('back')}>Cancel</Button></Card></Screen>;
  return <Screen title="Profile" go={go}><Card><Row style={{
        justifyContent: 'flex-start',
        gap: 16
      }}><Avatar size={72} /><View style={{
          flex: 1
        }}><H2>Sarah Tariq</H2><Small>sarah.tariq@email.com</Small></View></Row></Card><Section title="Financial Settings" /><Card balance><Item name="income" title="Monthly Income" value={'Rs. ' + income} onPress={() => go('incomeView')} /><Button onPress={() => go('incomeEdit')}>Edit Monthly Income</Button></Card><Section title="Account" /><Card><Item name="profile" title="Personal Information" subtitle="Name and account details" onPress={() => go('personal')} /><Item name="shieldLock" title="Password & Security" subtitle="Change your password" onPress={() => go('password')} /></Card><Button secondary onPress={() => go('logout')}>Log Out</Button><Center><Small>FinMind · Version 1.0.0</Small></Center></Screen>;
}
