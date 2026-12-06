import React from 'react';
import { Screen, Card, Center, Avatar, H2, Small, Field, Button, Link } from './ScreenKit';
export default function PasswordSecurityScreen({
  go
}) {
  return <Screen title="Password & Security" go={go}><Center><Avatar shield /><H2>Keep Your Account Secure</H2><Small style={{
        textAlign: 'center'
      }}>Create a strong password to protect your personal and financial information.</Small></Center><Card><Field label="Current Password" placeholder="Enter current password" type="password" /><Field label="New Password" placeholder="Enter new password" type="password" /><Small>Use at least 8 characters for your new password.</Small><Field label="Confirm New Password" placeholder="Re-enter new password" type="password" /></Card><Link onPress={() => go('forgot')}>Forgot your current password?</Link><Button onPress={() => go('profile')}>Update Password</Button><Button secondary onPress={() => go('back')}>Cancel</Button></Screen>;
}
