import React, { useState } from 'react';
import { View, Pressable, Modal, useWindowDimensions } from 'react-native';
import { Screen, Card, Row, T, H1, H2, Small, Big, Brand, Icon, Section, Bar, Bubble, C } from './ScreenKit';
import { reflection } from './data';
export default function HomeScreen({
  go,
  income
}) {
  const [month, setMonth] = useState('November 2026');
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState(null);
  const monthButton = React.useRef(null);
  const modalRoot = React.useRef(null);
  const [modalOrigin, setModalOrigin] = useState({x:0,y:0});
  const {
    width, height
  } = useWindowDimensions();
  const compact = width <= 375;
  return <Screen go={go}>
<View style={{
      backgroundColor: '#131417',
      borderRadius: 20,
      paddingVertical: 14,
      paddingHorizontal: 10,
      gap: 20,
      marginTop: -8,
      marginHorizontal: -10
    }}><Row><Brand /><Row style={{
          gap: compact ? 4 : 6
        }}><Pressable onPress={() => go('fin')} style={{
            backgroundColor: C.dark,
            borderRadius: 25,
            padding: compact ? 8 : 10
          }}><T green bold style={{
              fontSize: 12
            }}>✧ Ask Fin</T></Pressable>{[['bell', 'notifications', 'Notifications'], ['profile', 'profile', 'Profile']].map(([name, dest, label]) => <Pressable key={name} accessibilityLabel={label} onPress={() => go(dest)} style={{
            width: compact ? 30 : 35,
            height: compact ? 30 : 35,
            borderRadius: 20,
            backgroundColor: '#292c30',
            justifyContent: 'center',
            alignItems: 'center'
          }}><Icon name={name} /></Pressable>)}</Row></Row><H1>Welcome Sarah Tariq</H1></View>

<Card balance style={{ paddingTop: 12 }}>
  <View style={{ gap: 5 }}>
    <Row style={{ gap: 6, alignItems: 'center' }}>
      <Small style={{ flex: 1 }}>
        Accumulated Balance
      </Small>

      <Small style={{
        fontSize: compact ? 15 : 17,
        fontWeight: '500',
        textAlign: 'right',
        flexShrink: 0
      }}>
        December 2026
      </Small>
    </Row>

    <Big style={{
      fontSize: compact ? 24 : 30
    }}>
      Rs. 43,250
    </Big>
  </View>
<View style={{
        height: 1,
        backgroundColor: '#345044'
      }} /><Row style={{alignItems: "flex-start", gap: 8}}><View style={{flex: 1, minWidth: 0}}><Small style={{fontSize: compact ? 12 : 13}}>Monthly Income</Small><H2 style={{fontSize: compact ? 17 : 18}}>Rs. {income}</H2></View><View style={{flex: 1, minWidth: 0}}><Small style={{fontSize: compact ? 12 : 13}}>Remaining This Month</Small><H2 green style={{fontSize: compact ? 17 : 18}}>Rs. 18,438</H2></View></Row></Card>
<Section title="Expense Breakdown" action="View expenses" onPress={() => go('expenses')} /><Card><T>This month · 48% spent</T><Bar value={48} /><Small>Your spending progress across all categories</Small></Card>
<Section title="Savings Goals" action="View savings" onPress={() => go('savings')} /><Card>{[['laptop', 'New Laptop', '35,000', 65], ['plane', 'Travel Trip', '28,000', 53]].map(([icon, title, remaining, p], i) => <View key={title} style={{
        gap: 10,
        marginTop: i ? 5 : 0
      }}><Row><Bubble name={icon} style={{
            borderRadius: 23,
            width: compact ? 40 : 46, height: compact ? 40 : 46,
            backgroundColor: '#17382f'
          }} /><View style={{
            flex: 1, minWidth: 0
          }}><T bold>{title}</T><Small style={{
              marginTop: 4, fontSize: compact ? 12 : 13
            }}>Rs. {remaining} remaining</Small></View><T green bold style={{
            backgroundColor: '#17382f',
            borderRadius: 20,
            paddingVertical: 6,
            paddingHorizontal: compact ? 8 : 11, flexShrink: 0
          }}>{p}%</T></Row><Bar value={p} /></View>)}</Card>
<Card><Row style={{
        gap: 6
      }}><H2 style={{flex: 1, minWidth: 0, fontSize: compact ? 15 : 18}}>{month.split(' ')[0]} Reflection</H2><Pressable ref={monthButton} accessibilityRole="button" accessibilityLabel="Reflection month" accessibilityState={{ expanded: open }} onPress={() => {
          monthButton.current?.measureInWindow((x, y, w, h) => {
            setAnchor({ x, y, w, h });
            setOpen(true);
          });
        }} style={{
          backgroundColor: C.input,
          borderWidth: 1,
          borderColor: '#34373d',
          borderRadius: 12,
          padding: compact ? 6 : 8,
          flexShrink: 0,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6
        }}><T numberOfLines={1} style={{ fontSize: 12 }}>{month}</T><View style={{ transform: [{ rotate: '90deg' }] }}><Icon name="chevron" size={12} color={C.text} /></View></Pressable></Row>
      <Modal visible={open && !!anchor} transparent animationType="none" onRequestClose={() => setOpen(false)}>
        <View ref={modalRoot} collapsable={false} onLayout={() => modalRoot.current?.measureInWindow((x,y) => setModalOrigin({x,y}))} style={{ flex: 1 }}>
          <Pressable accessibilityLabel="Close month menu" onPress={() => setOpen(false)} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} />
          {anchor && <View style={{ position: 'absolute', width: anchor.w, left: Math.max(0, anchor.x - modalOrigin.x), top: anchor.y - modalOrigin.y + anchor.h + 1 + 86 <= height ? anchor.y - modalOrigin.y + anchor.h + 1 : Math.max(0, anchor.y - modalOrigin.y - 86), backgroundColor: '#25262b', borderColor: '#777980', borderWidth: 1, borderRadius: 0, padding: 0, elevation: 8 }}>
            {Object.keys(reflection).map(m => <Pressable key={m} accessibilityRole="button" accessibilityState={{ selected: month === m }} onPress={() => { setMonth(m); setOpen(false); }} style={({ hovered, pressed }) => ({ minHeight: 26, justifyContent: 'center', paddingHorizontal: 10, borderRadius: 0, backgroundColor: hovered || pressed || month === m ? '#1967d2' : 'transparent' })}><T style={{ fontSize: 12, color: '#ffffff' }}>{m}</T></Pressable>)}
          </View>}
        </View>
      </Modal><View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: 14
      }}>{['Monthly Salary', 'Total Expenses', 'Savings Added', 'Accumulated Balance'].map((label, i) => <View key={label} style={{
          width: '50%',
          paddingRight: 6
        }}><Small>{label}</Small><T bold green={i === 3} style={{
            marginTop: 5
          }}>Rs. {reflection[month][i]}</T></View>)}</View></Card></Screen>;
}
