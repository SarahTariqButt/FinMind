import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { Screen, Center, Brand, T, H1, Field, Row, Link, Button, C } from './ScreenKit';
export default function LoginScreen({
  go
}) {
  const [remember, setRemember] = useState(false);
  return <Screen auth><Center><Brand large /><T muted>Where Money meets Mind</T></Center><View><H1>Welcome Back!</H1><T muted style={{
        marginTop: 8
      }}>Log in to continue managing your finances.</T></View><Field label="Email Address" placeholder="Enter your email" type="email" /><Field label="Password" placeholder="Enter your password" type="password" /><Row style={{ gap: 8, flexWrap: "wrap" }}><Pressable accessibilityRole="checkbox" accessibilityState={{
        checked: remember
      }} onPress={() => setRemember(!remember)} style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6, flexShrink: 1, minWidth: 0
      }}><View style={{
          width: 15,
          height: 15,
          borderWidth: 1,
          borderRadius: 3,
          borderColor: C.muted,
          backgroundColor: remember ? C.green : 'transparent',
          alignItems: 'center',
          justifyContent: 'center'
        }}>{remember && <T style={{
            fontSize: 12,
            color: C.bg
          }}>✓</T>}</View><T bold style={{fontSize: 13}}>Remember me</T></Pressable><Link textStyle={{fontSize: 13}} onPress={() => go('forgot')}>Forgot Password?</Link></Row><Button onPress={() => go('demoLogin')}>Log In</Button><Center><T muted>OR</T></Center><Button secondary onPress={() => go('demoLogin')}>Continue with Google</Button><Center><Row style={{
        justifyContent: 'center', flexWrap: 'wrap',
        gap: 4
      }}><T muted>Don’t have an account?</T><Link onPress={() => go('signup')}>Sign Up</Link></Row></Center></Screen>;
}
