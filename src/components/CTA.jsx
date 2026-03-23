// src/components/CTA.jsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { colors, radii, shadows } from '../styles/tokens';
import useReveal from './useReveal';

export default function CTA() {
  const { animStyle, trigger } = useReveal();

  return (
    <Animated.View
      style={[styles['cta'], animStyle]}
      onLayout={() => trigger()}
    >
      <View style={styles['cta__inner']}>
        <Text style={styles['cta__title']}>
          Готов начать{'\n'}
          <Text style={styles['cta__title-accent']}>учиться?</Text>
        </Text>

        <Text style={styles['cta__sub']}>
          Присоединяйся к 200 000+ студентам, которые уже развиваются на ShuMe.{' '}
          Первые 7 дней - бесплатно.
        </Text>

        <View style={styles['cta__actions']}>
          <TouchableOpacity
            style={[styles['cta__btn'], styles['cta__btn--primary'], shadows.btnPink]}
            activeOpacity={0.85}
          >
            <Text style={styles['cta__btn-text--primary']}>Начать бесплатно</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles['cta__btn'], styles['cta__btn--ghost']]}
            activeOpacity={0.7}
          >
            <Text style={styles['cta__btn-text--ghost']}>Смотреть курсы</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  'cta': {
    paddingVertical: 80,
    paddingHorizontal: 20,
    alignItems: 'center',
  },

  'cta__inner': {
    maxWidth: 560,
    width: '100%',
    alignItems: 'center',
  },

  'cta__title': {
    fontSize: 42,
    fontWeight: '800',
    color: colors.text,
    lineHeight: 48,
    letterSpacing: -2,
    marginBottom: 18,
    textAlign: 'center',
  },

  'cta__title-accent': {
    color: colors.pink,
  },

  'cta__sub': {
    fontSize: 17,
    fontWeight: '400',
    color: colors.textSub,
    lineHeight: 28,
    marginBottom: 36,
    textAlign: 'center',
  },

  'cta__actions': {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  'cta__btn': {
    paddingHorizontal: 28,
    paddingVertical: 15,
    borderRadius: radii.btn,
    alignItems: 'center',
    justifyContent: 'center',
  },

  'cta__btn--primary': {
    backgroundColor: colors.pink,
  },

  'cta__btn--ghost': {
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderWidth: 1,
    borderColor: colors.divider,
  },

  'cta__btn-text--primary': {
    fontSize: 15,
    fontWeight: '600',
    color: colors.white,
    letterSpacing: -0.1,
  },

  'cta__btn-text--ghost': {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: -0.1,
  },
});
