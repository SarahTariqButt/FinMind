import React from 'react';
import { Screen, Card, Center, Avatar, H2, Small, Field, Button } from './ScreenKit';
export default function PersonalInformationScreen({
  go
}) {
  return <Screen title="Personal Information" go={go}><Center><Avatar /><H2>Sarah Tariq</H2><Small>Your account information</Small></Center><Card><Field label="Full Name" initial="Sarah Tariq" /><Field label="Email Address" initial="sarah.tariq@email.com" type="email" /><Small>Changes to your email address may require verification before they take effect.</Small></Card><Button onPress={() => go('profile')}>Save Changes</Button><Button secondary onPress={() => go('back')}>Cancel</Button></Screen>;
}
