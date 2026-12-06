import React from 'react';
import { Screen, Card, T, H2, Field, Button } from './ScreenKit';
export default function ForgotPasswordScreen({
  go,
  page
}) {
  return <Screen title={page === 'reset' ? 'FinMind' : 'Forgot Password'} go={go}>{page === 'reset' ? <><Card><H2>Check your email</H2><T muted>Demo only — no email has been sent.</T></Card><Button onPress={() => go('login')}>Back to Login</Button></> : <><T muted>Enter your email address to preview password recovery.</T><Field label="Email Address" placeholder="Enter your email" type="email" /><Button onPress={() => go('reset')}>Send Reset Link</Button><Button secondary onPress={() => go('login')}>Back to Login</Button></>}</Screen>;
}
