import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Image, StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
export const C = {
  bg: '#101113',
  card: '#1b1d21',
  border: '#303338',
  text: '#f4f5f7',
  muted: '#a5a9b0',
  green: '#39d9a5',
  dark: '#193c32',
  balance: '#172e27',
  input: '#25282d',
  red: '#f08080'
};
export const logo = require('../assets/logo.png');
export const paths = {
  home: 'M3 10l9-7 9 7v10h-6v-6H9v6H3z',
  budgets: 'M12 3v9h9A9 9 0 1 1 12 3z M15 3a9 9 0 0 1 6 6h-6z',
  expenses: 'M3 6h18v14H3z M3 10h18 M6 16h4',
  savings: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M12 12h0',
  profile: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2',
  bell: 'M5 16h14l-2-3V8a5 5 0 0 0-10 0v5z M10 19a2 2 0 0 0 4 0',
  bag: 'M5 8h14l1 13H4z M9 8V6a3 3 0 0 1 6 0v2',
  truck: 'M3 5h12v12H3z M15 10h4l3 4v3h-7 M7 20a2 2 0 1 0 0-4 M18 20a2 2 0 1 0 0-4',
  shield: 'M12 3l8 4v6c0 4-4 7-8 9-4-2-8-5-8-9V7z',
  laptop: 'M5 4h14v13H5z M2 20h20',
  income: 'M3 5h18v14H3z M15 12h6 M16 12h0',
  cpu: 'M6 6h12v12H6z M9 9h6v6H9z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4',
  plane: 'M22 2L9 15 M22 2l-6 20-4-9-9-4z',
  education: 'M2 9l10-5 10 5-10 5z M6 11v6l6 3 6-3v-6',
  car: 'M3 16v-5l3-5h12l3 5v5z M5 16v3 M19 16v3 M3 11h18',
  phone: 'M7 2h10v20H7z M10 18h4',
  gift: 'M3 9h18v4H3z M5 13v8h14v-8 M12 9v12 M12 9C3 9 5 1 9 5l3 4c9 0 7-8 3-4z',
  heart: 'M12 21L3 12C-1 5 7 1 12 7c5-6 13-2 9 5z',
  question: 'M9 8a3 3 0 1 1 4 3c-1 1-1 2-1 3 M12 19h0',
  trend: 'M3 18l6-6 4 4 8-9 M15 7h6v6',
  food: 'M5 3v8a3 3 0 0 0 6 0V3 M8 3v19 M18 3c-3 3-3 8-3 10h4v9 M19 3v10',
  chevron: 'm9 5 7 7-7 7',
  send: 'M22 2 7 17M22 2 15 22l-4-9-9-4z'
};
export function Icon({
  name,
  size = 21,
  color = C.green
}) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">{name === 'target' ? <><Circle cx="12" cy="12" r="9" /><Circle cx="12" cy="12" r="5" /><Circle cx="12" cy="12" r="1" /></> : name === 'shieldLock' ? <><Path d={paths.shield} /><Rect x="9" y="11" width="6" height="5" rx="1" /><Path d="M10 11V9a2 2 0 0 1 4 0v2" /></> : <Path d={paths[name] || paths.budgets} />}</Svg>;
}
export function T({
  children,
  style,
  small = false,
  muted = false,
  bold = false,
  green = false,
  numberOfLines
}) {
  return <Text maxFontSizeMultiplier={1.1} numberOfLines={numberOfLines} style={[s.text, small && s.small, muted && {
    color: C.muted
  }, bold && {
    fontWeight: '700'
  }, green && {
    color: C.green
  }, style]}>{children}</Text>;
}
export function H1({
  children,
  style
}) {
  return <T bold style={[{
    fontSize: 24
  }, style]}>{children}</T>;
}
export function H2({
  children,
  style,
  green
}) {
  return <T bold green={green} style={[{
    fontSize: 18
  }, style]}>{children}</T>;
}
export function Small({
  children,
  style
}) {
  return <T small muted style={style}>{children}</T>;
}
export function Big({
  children,
  style
}) {
  const {
    width
  } = useWindowDimensions();
  return <T green style={[{
    fontSize: width <= 360 ? 26 : 30,
    fontWeight: '800'
  }, style]}>{children}</T>;
}
export function Row({
  children,
  style
}) {
  return <View style={[s.row, style]}>{children}</View>;
}
export function Col({
  children,
  style
}) {
  return <View style={style}>{children}</View>;
}
export function Card({
  children,
  balance,
  style
}) {
  return <View style={[s.card, balance && s.balance, style]}>{children}</View>;
}
export function Link({
  children,
  onPress,
  style,
  textStyle
}) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={[{
    paddingVertical: 4, flexShrink: 1, minWidth: 0
  }, style]}><T green style={[{
      fontWeight: '600', fontSize: 14, textAlign: 'right'
    }, textStyle]}>{children}</T></Pressable>;
}
export function Button({
  children,
  onPress,
  secondary,
  flex,
  disabled
}) {
  return <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={[s.btn, secondary && s.secondary, flex && {
    flex: 1
  }, disabled && {
    opacity: 0.55
  }]}><T bold style={{
      color: secondary ? C.green : '#10261e',
      textAlign: 'center'
    }}>{children}</T></Pressable>;
}
export function Section({
  title,
  action,
  onPress
}) {
  const { width } = useWindowDimensions();
  return <Row style={{ marginTop: 5, gap: 8 }}>
    <H2 style={{ flex: 1, minWidth: 0, fontSize: width <= 375 ? 17 : 18 }}>{title}</H2>
    {action && <Link style={{ maxWidth: '43%' }} onPress={onPress}>{action}</Link>}
  </Row>;
}
export function Bubble({
  name,
  color = C.green,
  style,
  size = 21
}) {
  return <View style={[s.ico, style]}><Icon name={name} color={color} size={size} /></View>;
}
export function Item({
  name,
  title,
  subtitle,
  value,
  onPress
}) {
  return <Pressable accessibilityRole={onPress ? 'button' : undefined} disabled={!onPress} onPress={onPress} style={s.item}><Bubble name={name} style={name === 'shieldLock' ? {
      borderRadius: 23,
      backgroundColor: C.dark
    } : undefined} /><View style={{
      flex: 1,
      minWidth: 0
    }}><T bold>{title}</T>{subtitle ? <Small style={{
        marginTop: 5
      }}>{subtitle}</Small> : null}</View><T green bold style={{
      fontSize: 14
    }}>{value || '›'}</T></Pressable>;
}
export function Bar({
  value,
  color = C.green
}) {
  return <View style={s.bar}><View style={{
      height: 8,
      width: value + '%',
      backgroundColor: color,
      borderRadius: 8
    }} /></View>;
}
export function Brand({
  large = false
}) {
  const {
    width
  } = useWindowDimensions();
  const compact = width <= 375;
  return <Row style={{
    gap: 7,
    justifyContent: 'center'
  }}><Image source={logo} style={{
      width: large ? 48 : compact ? 29 : 35,
      height: large ? 48 : compact ? 29 : 35
    }} resizeMode="contain" /><T bold style={{
      fontSize: large ? 36 : compact ? 20 : 23, flexShrink: 0,
      letterSpacing: -0.6
    }}>Fin<T green bold style={{
        fontSize: large ? 36 : compact ? 20 : 23
      }}>Mind</T></T></Row>;
}
export function Heading({
  title,
  go
}) {
  return <Row style={{
    justifyContent: 'flex-start',
    gap: 13
  }}><Pressable accessibilityLabel="Back" onPress={() => go('back')} style={s.back}><T style={{
        fontSize: 23
      }}>‹</T></Pressable><H1>{title}</H1></Row>;
}
export function Screen({
  title,
  go,
  children,
  auth = false
}) {
  const {
    width
  } = useWindowDimensions();
  return <ScrollView style={{
    flex: 1
  }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{
    padding: width <= 375 ? 14 : 20,
    paddingTop: auth ? (width <= 375 ? 32 : 45) : width <= 375 ? 14 : 20,
    paddingBottom: 24,
    gap: auth ? (width <= 375 ? 16 : 20) : 16,
    flexGrow: 1
  }}>{title ? <Heading title={title} go={go} /> : null}{children}</ScrollView>;
}
export function Field({
  label,
  placeholder = '',
  value,
  onChangeText,
  initial = '',
  type = 'text',
  readOnly = false
}) {
  return <View style={{
    gap: 8
  }}><T style={{
      fontWeight: '600'
    }}>{label}</T><TextInput maxFontSizeMultiplier={1.1} accessibilityLabel={label} placeholder={placeholder} placeholderTextColor="#777c85" {...value !== undefined ? {
      value,
      onChangeText
    } : {
      defaultValue: initial
    }} editable={!readOnly} secureTextEntry={type === 'password'} keyboardType={type === 'number' ? 'decimal-pad' : type === 'email' ? 'email-address' : 'default'} autoCapitalize={type === 'email' || type === 'password' ? 'none' : 'sentences'} style={s.input} /></View>;
}

export function Chips({
  items,
  initial = 0,
  icons = false
}) {
  const [active, setActive] = useState(initial);

  const renderChip = (x, i) => (
    <Pressable
      key={i}
      accessibilityRole="button"
      accessibilityLabel={icons ? x[1] : x}
      accessibilityState={{
        selected: active === i
      }}
      onPress={() => setActive(i)}
      style={[
        s.chip,
        icons && {
          flex: 1,
          minWidth: 0,
          padding: 10,
          paddingHorizontal: 2,
          gap: 6,
          alignItems: 'center',
          justifyContent: 'center'
        },
        active === i && {
          backgroundColor: C.dark,
          borderColor: C.green
        }
      ]}
    >
      {icons ? (
        <>
          <Icon name={x[0]} size={24} />

          <Small
            style={{
              fontSize: 10,
              textAlign: 'center'
            }}
          >
            {x[1]}
          </Small>
        </>
      ) : (
        <T green={active === i}>{x}</T>
      )}
    </Pressable>
  );

  if (icons) {
    const rows = [];

    for (let i = 0; i < items.length; i += 4) {
      rows.push(items.slice(i, i + 4));
    }

    return (
      <View style={{ gap: 8 }}>
        {rows.map((row, rowIndex) => (
          <View
            key={rowIndex}
            style={{
              flexDirection: 'row',
              gap: 8
            }}
          >
            {row.map((x, i) =>
              renderChip(x, rowIndex * 4 + i)
            )}

            {Array.from({
              length: 4 - row.length
            }).map((_, i) => (
              <View
                key={`empty-${i}`}
                style={{ flex: 1 }}
              />
            ))}
          </View>
        ))}
      </View>
    );
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10
      }}
    >
      {items.map(renderChip)}
    </View>
  );
}

export function Avatar({
  size = 90,
  shield = false
}) {
  return <View style={{
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: C.dark,
    alignItems: 'center',
    justifyContent: 'center'
  }}>{shield ? <Icon name="shieldLock" size={38} /> : <T green style={{
      fontSize: 30,
      fontWeight: '800'
    }}>ST</T>}</View>;
}
export function Center({
  children,
  style
}) {
  return <View style={[{
    alignItems: 'center'
  }, style]}>{children}</View>;
}
export function Amount({
  label,
  value,
  description
}) {
  return <View style={{
    gap: 13
  }}><Small>{label}</Small><Big>Rs. {value}</Big>{description ? <Small>{description}</Small> : null}</View>;
}
export function Nav({
  page,
  go
}) {
  return <View style={s.nav}>{[['home', 'Home'], ['budgets', 'Budgets'], ['expenses', 'Expenses'], ['savings', 'Savings']].map(([id, label]) => <Pressable accessibilityRole="tab" accessibilityState={{
      selected: page === id
    }} key={id} onPress={() => go(id)} style={{
      alignItems: 'center',
      gap: 5,
      flex: 1
    }}><Icon name={id} color={page === id ? C.green : C.muted} /><T style={{
        fontSize: 11,
        color: page === id ? C.green : C.muted
      }}>{label}</T></Pressable>)}</View>;
}
export const s = StyleSheet.create({
  text: {
    fontSize: 15,
    color: C.text,
    flexShrink: 1
  },
  small: {
    fontSize: 13
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    minWidth: 0
  },
  card: {
    backgroundColor: C.card,
    borderColor: C.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 17,
    gap: 13,
    minWidth: 0
  },
  balance: {
    backgroundColor: C.balance,
    borderColor: '#29473d'
  },
  btn: {
    backgroundColor: C.green,
    minHeight: 52,
    borderRadius: 13,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  secondary: {
    backgroundColor: C.dark,
    borderWidth: 1,
    borderColor: '#285d4b'
  },
  ico: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#292c32',
    alignItems: 'center',
    justifyContent: 'center'
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    minHeight: 60,
    paddingVertical: 3
  },
  bar: {
    height: 8,
    borderRadius: 8,
    backgroundColor: '#34373d',
    overflow: 'hidden'
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center'
  },
  input: {
    backgroundColor: C.input,
    borderColor: '#34373d',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    color: C.text,
    fontSize: 15,
    minWidth: 0
  },
  chip: {
    backgroundColor: '#292c32',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: C.card,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 10,
    paddingBottom: 12,
    paddingHorizontal: 4
  }
});
