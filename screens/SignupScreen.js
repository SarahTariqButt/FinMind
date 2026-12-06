import React from 'react';
import { View } from 'react-native';
import { Screen, Center, Brand, T, H1, Field, Row, Link, Button } from './ScreenKit';
export default function SignupScreen({
  go
}) {
  return <Screen auth><Center><Brand large /><T muted>Where Money meets Mind</T></Center><View><H1>Create Account</H1><T muted style={{
        marginTop: 8
      }}>Start your journey towards smarter money management.</T></View><Field label="Full Name" placeholder="Enter your full name" /><Field label="Email Address" placeholder="Enter your email" type="email" /><Field label="Password" placeholder="Enter your password" type="password" /><Field label="Confirm Password" placeholder="Re-enter your password" type="password" /><Button onPress={() => go('demoLogin')}>Create Account</Button><Center><T muted>OR</T></Center><Button secondary onPress={() => go('demoLogin')}>Continue with Google</Button><Center><Row style={{
        justifyContent: 'center', flexWrap: 'wrap',
        gap: 4
      }}><T muted>Already have an account?</T><Link onPress={() => go('login')}>Log In</Link></Row></Center></Screen>;
}
