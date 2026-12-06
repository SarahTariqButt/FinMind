import React, { useState } from 'react';
import { View, TextInput, Image, Pressable, ScrollView, KeyboardAvoidingView, Platform, Keyboard, useWindowDimensions } from 'react-native';
import { Heading, C, T, H1, H2, Small, Card, Icon, logo } from './ScreenKit';
const suggestions = [['budgets', 'Where is most of my money going?'], ['question', 'How much can I safely spend?'], ['savings', 'How can I reach my savings goals faster?'], ['trend', 'Am I on track with my budget?']];
export default function FinAIScreen({
  go
}) {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState('');
  const {
    width
  } = useWindowDimensions();
  const pad = width <= 360 ? 14 : 20;
  function send(q) {
    if (!q.trim()) return;
    setSent(q);
    setMessage('');
    Keyboard.dismiss();
  }
  return <KeyboardAvoidingView style={{
    flex: 1
  }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{
      padding: pad,
      gap: 16,
      flexGrow: 1
    }}><Heading title="Ask Fin" go={go} /><View style={{
        alignItems: 'center',
        gap: 12,
        paddingTop: 12,
        paddingHorizontal: 8,
        paddingBottom: 28
      }}><View style={{
          width: 94,
          height: 94,
          borderRadius: 27,
          backgroundColor: C.dark,
          alignItems: 'center',
          justifyContent: 'center'
        }}><Image source={logo} style={{
            width: 65,
            height: 65
          }} resizeMode="contain" /></View><H1 style={{
          fontSize: 27,
          fontWeight: '800'
        }}>Hi, Sarah Tariq!</H1><H2 style={{
          fontSize: 22
        }}>I’m <T green bold style={{
            fontSize: 22
          }}>Fin.</T></H2><T muted style={{
          fontSize: 14,
          lineHeight: 21,
          textAlign: 'center'
        }}>I know your finances and I’m here to help you make smarter money decisions.</T></View><H2 style={{
        fontSize: 17,
        marginTop: 8
      }}>What would you like to know?</H2>{suggestions.map(([icon, q]) => <Pressable accessibilityRole="button" key={q} onPress={() => send(q)} style={{
        minHeight: 58,
        backgroundColor: C.card,
        borderRadius: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 15,
        paddingHorizontal: 14
      }}><Icon name={icon} /><T style={{
          flex: 1
        }}>{q}</T><Icon name="chevron" size={16} color={C.muted} /></Pressable>)}{sent ? <View style={{
        gap: 16
      }}><Card balance><T>{sent}</T></Card><Card><T>Thanks for asking! This is a static preview. AI and financial-data connections are not integrated yet.</T></Card></View> : null}<View style={{
        flex: 1
      }} /></ScrollView><View style={{
      paddingHorizontal: pad,
      paddingBottom: 20,
      paddingTop: 10,
      gap: 8,
      backgroundColor: C.bg
    }}><View style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: C.card,
        borderRadius: 15,
        paddingVertical: 5,
        paddingHorizontal: 10
      }}><TextInput accessibilityLabel="Message to Fin" placeholder="Ask anything about your finances..." placeholderTextColor={C.muted} value={message} onChangeText={setMessage} returnKeyType="send" onSubmitEditing={() => send(message)} style={{
          flex: 1,
          minHeight: 44,
          fontSize: 11,
          color: C.text,
          paddingVertical: 8
        }} /><Pressable accessibilityLabel="Send" onPress={() => send(message)} style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          backgroundColor: C.green,
          alignItems: 'center',
          justifyContent: 'center'
        }}><Icon name="send" color="#10261e" size={23} /></Pressable></View><Small style={{
        fontSize: 10,
        textAlign: 'center',
        color: '#747a83'
      }}>Fin’s suggestions are for informational purposes.</Small></View></KeyboardAvoidingView>;
}
