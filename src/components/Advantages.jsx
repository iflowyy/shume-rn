// src/components/Advantages.jsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { colors, radii } from '../styles/tokens';
import useReveal from './useReveal';

// SVG заменяем на Text-эмодзи / Unicode — в RN SVG требует отдельного пакета
const LIST = [
  {
    title: 'Эксперты-практики',
    text: 'Только авторы с реальным опытом и подтверждёнными результатами. Никакой теории ради теории.',
    icon: '◈',
  },
  {
    title: 'Учись в своём темпе',
    text: 'Доступ к материалам навсегда. Смотри лекции когда удобно, возвращайся к нужным урокам в любой момент.',
    icon: '◷',
  },
  {
    title: 'Сертификаты рынка',
    text: 'Дипломы и сертификаты, которые признают работодатели. Добавляй в портфолио и LinkedIn.',
    icon: '◉',
  },
];

function AdvItem({ item, index }) {
  const { animStyle, trigger } = useReveal(index * 80);

  return (
    <Animated.View
      style={[
        styles['adv-item'],
        index === 0 && styles['adv-item--first'],
        index === LIST.length - 1 && styles['adv-item--last'],
        animStyle,
      ]}
      onLayout={() => trigger()}
    >
      <View style={styles['adv-item__icon']}>
        <Text style={styles['adv-item__icon-text']}>{item.icon}</Text>
      </View>
      <View style={styles['adv-item__body']}>
        <Text style={styles['adv-item__title']}>{item.title}</Text>
        <Text style={styles['adv-item__text']}>{item.text}</Text>
      </View>
    </Animated.View>
  );
}

export default function Advantages() {
  const { animStyle, trigger } = useReveal();

  return (
    <Animated.View
      style={[styles['adv'], animStyle]}
      onLayout={() => trigger()}
      nativeID="advantages"
    >
      <View style={styles['adv__inner']}>
        <View style={styles['adv__layout']}>

          {/* Левая колонка — заголовок */}
          <View style={styles['adv__left']}>
            <Text style={styles['adv__title']}>
              Всё для{'\n'}твоего роста
            </Text>
            <Text style={styles['adv__sub']}>
              Платформа, на которой комфортно и студентам, и преподавателям
            </Text>
          </View>

          {/* Правая колонка — список */}
          <View style={styles['adv__right']}>
            {LIST.map((item, i) => (
              <AdvItem key={i} item={item} index={i} />
            ))}
          </View>

        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  'adv': {
    paddingVertical: 80,
    paddingHorizontal: 20,
  },

  'adv__inner': {
    maxWidth: 1160,
    alignSelf: 'center',
    width: '100%',
  },

  'adv__layout': {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 48,
    alignItems: 'flex-start',
  },

  'adv__left': {
    flex: 1,
    minWidth: 240,
  },

  'adv__title': {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -1,
    lineHeight: 38,
    marginBottom: 14,
  },

  'adv__sub': {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textSub,
    lineHeight: 26,
  },

  'adv__right': {
    flex: 1,
    minWidth: 280,
  },

  'adv-item': {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'flex-start',
    paddingVertical: 28,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },

  'adv-item--first': {
    paddingTop: 0,
  },

  'adv-item--last': {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },

  'adv-item__icon': {
    width: 44,
    height: 44,
    borderRadius: radii.icon,
    backgroundColor: colors.pinkSoft,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  'adv-item__icon-text': {
    fontSize: 20,
    color: colors.pink,
  },

  'adv-item__body': {
    flex: 1,
  },

  'adv-item__title': {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: -0.3,
    marginBottom: 6,
    lineHeight: 24,
  },

  'adv-item__text': {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textSub,
    lineHeight: 24,
  },
});
