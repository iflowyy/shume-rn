// src/components/useReveal.js
// Аналог IntersectionObserver из веб-версии.
// В React Native используем onLayout + ScrollView ref для определения видимости.
// Простая версия: анимируем при mount (onLayout вызывается когда компонент отрисован).

import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export default function useReveal(delay = 0) {
  const opacity   = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;

  const trigger = () => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 750,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 750,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animStyle = {
    opacity,
    transform: [{ translateY }],
  };

  return { animStyle, trigger };
}
