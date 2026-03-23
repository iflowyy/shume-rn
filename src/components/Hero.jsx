// src/components/Hero.jsx
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { colors, radii, shadows } from '../styles/tokens';

const { width } = Dimensions.get('window');

const STATS = [
  { val: '50 000+', label: 'курсов в каталоге' },
  { val: '340+',    label: 'экспертов' },
  { val: '98%',     label: 'довольных студентов' },
];

export default function Hero() {
  // Анимации появления (аналог CSS silkReveal + animation-delay)
  const line1  = useRef(new Animated.Value(0)).current;
  const line2  = useRef(new Animated.Value(0)).current;
  const line3  = useRef(new Animated.Value(0)).current;
  const sub    = useRef(new Animated.Value(0)).current;
  const actions= useRef(new Animated.Value(0)).current;
  const stats  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const makeAnim = (val, delay) =>
      Animated.timing(val, {
        toValue: 1,
        duration: 900,
        delay,
        useNativeDriver: true,
      });

    Animated.parallel([
      makeAnim(line1,   100),
      makeAnim(line2,   200),
      makeAnim(line3,   300),
      makeAnim(sub,     500),
      makeAnim(actions, 650),
      makeAnim(stats,   800),
    ]).start();
  }, []);

  const animStyle = (val) => ({
    opacity: val,
    transform: [{
      translateY: val.interpolate({
        inputRange: [0, 1],
        outputRange: [28, 0],
      }),
    }],
  });

  return (
    <View style={styles['hero']}>
      <View style={styles['hero__inner']}>

        {/* Контент */}
        <View style={styles['hero__content']}>
          <View style={styles['hero__title']}>
            <Animated.Text style={[styles['hero__title-line'], animStyle(line1)]}>
              Знания,
            </Animated.Text>
            <Animated.Text style={[styles['hero__title-line'], animStyle(line2)]}>
              которые
            </Animated.Text>
            <Animated.Text style={[styles['hero__title-line'], animStyle(line3)]}>
              <Text style={styles['hero__title-accent']}>меняют</Text>
              {' '}всё
            </Animated.Text>
          </View>

          <Animated.Text style={[styles['hero__sub'], animStyle(sub)]}>
            Тысячи онлайн-курсов от лучших экспертов.{'\n'}
            Учитесь в своём темпе — получайте навыки,{'\n'}
            которые востребованы прямо сейчас.
          </Animated.Text>

          <Animated.View style={[styles['hero__actions'], animStyle(actions)]}>
            <TouchableOpacity
              style={[styles['hero__btn'], styles['hero__btn--primary'], shadows.btnPink]}
              activeOpacity={0.85}
            >
              <Text style={styles['hero__btn-text--primary']}>Выбрать курс</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles['hero__btn'], styles['hero__btn--ghost']]}
              activeOpacity={0.7}
            >
              <Text style={styles['hero__btn-text--ghost']}>Смотреть каталог</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* Статистика */}
        <Animated.View style={[styles['hero__stats'], animStyle(stats)]}>
          {STATS.map((s, i) => (
            <React.Fragment key={i}>
              <View style={styles['hero__stat']}>
                <Text style={styles['hero__stat-val']}>{s.val}</Text>
                <Text style={styles['hero__stat-label']}>{s.label}</Text>
              </View>
              {i < STATS.length - 1 && (
                <View style={styles['hero__stat-divider']} />
              )}
            </React.Fragment>
          ))}
        </Animated.View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  'hero': {
    minHeight: 520,
    paddingTop: 120,
    paddingBottom: 80,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  'hero__inner': {
    width: '100%',
    maxWidth: 760,
    alignItems: 'center',
  },

  'hero__content': {
    alignItems: 'center',
    marginBottom: 56,
    width: '100%',
  },

  'hero__title': {
    alignItems: 'center',
    marginBottom: 24,
  },

  'hero__title-line': {
    fontSize: width > 400 ? 72 : 56,
    fontWeight: '800',
    lineHeight: width > 400 ? 76 : 60,
    letterSpacing: -3,
    color: colors.text,
    textAlign: 'center',
  },

  'hero__title-accent': {
    color: colors.pink,
  },

  'hero__sub': {
    fontSize: 17,
    fontWeight: '400',
    color: colors.textSub,
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: 36,
    maxWidth: 480,
  },

  'hero__actions': {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  'hero__btn': {
    paddingHorizontal: 28,
    paddingVertical: 15,
    borderRadius: radii.btn,
    alignItems: 'center',
    justifyContent: 'center',
  },

  'hero__btn--primary': {
    backgroundColor: colors.pink,
  },

  'hero__btn--ghost': {
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderWidth: 1,
    borderColor: colors.divider,
  },

  'hero__btn-text--primary': {
    fontSize: 15,
    fontWeight: '600',
    color: colors.white,
    letterSpacing: -0.1,
  },

  'hero__btn-text--ghost': {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: -0.1,
  },

  'hero__stats': {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: 40,
    width: '100%',
  },

  'hero__stat': {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  'hero__stat-divider': {
    width: 1,
    height: 40,
    backgroundColor: colors.divider,
    alignSelf: 'center',
  },

  'hero__stat-val': {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.5,
    lineHeight: 30,
    marginBottom: 4,
    textAlign: 'center',
  },

  'hero__stat-label': {
    fontSize: 12,
    fontWeight: '400',
    color: colors.textLabel,
    lineHeight: 18,
    textAlign: 'center',
  },
});
