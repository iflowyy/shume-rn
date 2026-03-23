// src/components/Nav.jsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { colors, radii, shadows } from '../styles/tokens';

const LINKS = [
  { label: 'Курсы',         id: 'courses' },
  { label: 'Преимущества',  id: 'advantages' },
  { label: 'Отзывы',        id: 'reviews' },
];

export default function Nav({ onScrollTo }) {
  return (
    <View style={styles['nav']}>
      {/* Логотип */}
      <View style={styles['nav__logo-wrap']}>
        <Text style={styles['nav__logo']}>
          Shu<Text style={styles['nav__logo-accent']}>Me</Text>
        </Text>
      </View>

      {/* Разделитель */}
      <View style={styles['nav__divider']} />

      {/* Ссылки */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles['nav__links']}
        contentContainerStyle={styles['nav__links-inner']}
      >
        {LINKS.map((link) => (
          <TouchableOpacity
            key={link.id}
            style={styles['nav__link']}
            onPress={() => onScrollTo?.(link.id)}
            activeOpacity={0.7}
          >
            <Text style={styles['nav__link-text']}>{link.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* CTA кнопка */}
      <TouchableOpacity
        style={[styles['nav__cta'], shadows.btnPink]}
        activeOpacity={0.85}
      >
        <Text style={styles['nav__cta-text']}>Начать</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  'nav': {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    borderRadius: 50,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    paddingVertical: 10,
    paddingLeft: 20,
    paddingRight: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 5,
    gap: 4,
  },

  'nav__logo-wrap': {
    flexShrink: 0,
  },

  'nav__logo': {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
  },

  'nav__logo-accent': {
    color: colors.pink,
  },

  'nav__divider': {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
    marginHorizontal: 12,
    flexShrink: 0,
  },

  'nav__links': {
    flex: 1,
    flexShrink: 1,
  },

  'nav__links-inner': {
    flexDirection: 'row',
    gap: 2,
    alignItems: 'center',
  },

  'nav__link': {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
  },

  'nav__link-text': {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSub,
  },

  'nav__cta': {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.pink,
    flexShrink: 0,
    marginLeft: 4,
  },

  'nav__cta-text': {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
  },
});
