
import React, { useEffect, useRef } from 'react';
import {
  View,
  Image,
  Animated,
  Easing
} from 'react-native';

import Svg, {
  Defs,
  RadialGradient,
  Stop,
  Circle,
  Text as SvgText
} from 'react-native-svg';

import { T, C, logo } from './ScreenKit';

function Coin({ size }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
    >
      <Defs>
        <RadialGradient id="gold">
          <Stop offset="0" stopColor="#f8dfa2" />
          <Stop offset="1" stopColor="#c58c2d" />
        </RadialGradient>
      </Defs>

      <Circle
        cx="10"
        cy="10"
        r="9"
        fill="url(#gold)"
        stroke="#ffe5a1"
        strokeWidth="2"
      />

      <SvgText
        x="10"
        y="14"
        fontSize="12"
        fontWeight="900"
        textAnchor="middle"
        fill="#875823"
      >
        $
      </SvgText>
    </Svg>
  );
}

export default function FinancialIntelligenceSplash({
  onFinish
}) {
  const spin = useRef(new Animated.Value(0)).current;

  const progress = useRef(
    new Animated.Value(0)
  ).current;

  const finishRef = useRef(onFinish);

  // Keep the latest callback without restarting animations.
  useEffect(() => {
    finishRef.current = onFinish;
  }, [onFinish]);

  // Start animations once when the splash screen mounts.
  useEffect(() => {
    spin.setValue(0);
    progress.setValue(0);

    const orbit = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
        isInteraction: false
      }),
      {
        iterations: -1,
        resetBeforeIteration: true
      }
    );

    const load = Animated.timing(progress, {
      toValue: 1,
      duration: 5000,
      easing: Easing.linear,
      useNativeDriver: false,
      isInteraction: false
    });

    orbit.start();
    load.start();

    const timer = setTimeout(() => {
      finishRef.current?.();
    }, 7000);

    return () => {
      clearTimeout(timer);
      orbit.stop();
      load.stop();
    };
  }, [spin, progress]);

  // Clockwise rotation.
  const rotation = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  // Anticlockwise rotation.
  const reverse = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-360deg']
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#0b1116',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 70
      }}
    >

      {/* Orbit Container */}

      <View
        style={{
          width: 150,
          height: 150,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 22
        }}
      >

        {/* Outer Orbit */}

        <Animated.View
          style={{
            position: 'absolute',
            width: 150,
            height: 150,
            borderRadius: 75,
            borderWidth: 1.5,
            borderColor: '#236449',
            transform: [
              { rotate: rotation }
            ]
          }}
        >
          <View
            style={{
              position: 'absolute',
              top: 9,
              right: 12
            }}
          >
            <Coin size={17} />
          </View>
        </Animated.View>

        {/* Inner Orbit */}

        <Animated.View
          style={{
            position: 'absolute',
            width: 117,
            height: 117,
            borderRadius: 58.5,
            borderWidth: 1.5,
            borderColor: '#245846',
            transform: [
              { rotate: reverse }
            ]
          }}
        >
          <View
            style={{
              position: 'absolute',
              bottom: 2,
              left: 15
            }}
          >
            <Coin size={13} />
          </View>
        </Animated.View>

        {/* Original FinMind Logo */}

        <Image
          source={logo}
          style={{
            width: 57,
            height: 57
          }}
          resizeMode="contain"
        />
      </View>

      {/* FinMind Brand Name */}

      <T
        bold
        style={{
          fontSize: 36,
          letterSpacing: -0.6
        }}
      >
        Fin
        <T
          bold
          green
          style={{
            fontSize: 36
          }}
        >
          Mind
        </T>
      </T>

      {/* Tagline */}

      <T
        muted
        style={{
          marginTop: 8
        }}
      >
        Where Money meets Mind
      </T>

      {/* Loading Section */}

      <View
        style={{
          position: 'absolute',
          bottom: '9%',
          width: '65%',
          alignItems: 'center'
        }}
      >

        {/* Progress Bar */}

        <View
          style={{
            height: 3,
            borderRadius: 8,
            backgroundColor: '#34373d',
            width: '100%',
            marginBottom: 20,
            overflow: 'hidden'
          }}
        >
          <Animated.View
            style={{
              height: 3,
              borderRadius: 8,
              backgroundColor: C.green,
              width: progress.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%']
              })
            }}
          />
        </View>

        {/* Loading Text */}

        <T
          style={{
            fontSize: 10,
            color: '#a5b5b0',
            letterSpacing: 2
          }}
        >
          INITIALIZING
        </T>

      </View>
    </View>
  );
}
