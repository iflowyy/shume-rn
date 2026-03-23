// src/components/Reviews.jsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { colors, radii, shadows } from '../styles/tokens';
import useReveal from './useReveal';

const REVIEWS = [
  {
    initials: 'МК',
    name: 'Мария К.',
    role: 'Маркетолог',
    text: 'Прошла курс по продвижению образовательных программ — уже через месяц увеличила продажи школы в 2 раза. Контент очень практичный, без воды.',
  },
  {
    initials: 'АС',
    name: 'Алексей С.',
    role: 'Основатель онлайн-школы',
    text: 'ShuMe помог запустить первый курс за 3 недели. Интерфейс понятный, поддержка отвечает быстро. Рекомендую всем, кто хочет выйти на рынок.',
  },
  {
    initials: 'ЕВ',
    name: 'Елена В.',
    role: 'HR-директор',
    text: 'Закупаем корпоративные лицензии на обучение сотрудников. Огромный выбор, честные цены и удобная аналитика прохождения курсов.',
  },
];

function ReviewCard({ review, index }) {
  const { animStyle, trigger } = useReveal(index * 80);

  return (
    <Animated.View
      style={[styles['review-card'], animStyle, shadows.card]}
      onLayout={() => trigger()}
    >
      <View style={styles['review-card__top']}>
        <Text style={styles['review-card__stars']}>★★★★★</Text>
        <Text style={styles['review-card__text']}>«{review.text}»</Text>
      </View>

      <View style={styles['review-card__author']}>
        <View style={styles['review-card__avatar']}>
          <Text style={styles['review-card__avatar-text']}>{review.initials}</Text>
        </View>
        <View>
          <Text style={styles['review-card__name']}>{review.name}</Text>
          <Text style={styles['review-card__role']}>{review.role}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

export default function Reviews() {
  const { animStyle, trigger } = useReveal();

  return (
    <Animated.View
      style={[styles['reviews'], animStyle]}
      onLayout={() => trigger()}
      nativeID="reviews"
    >
      <View style={styles['reviews__inner']}>
        <Text style={styles['reviews__title']}>
          Что говорят{'\n'}студенты
        </Text>
        <Text style={styles['reviews__sub']}>
          Реальные истории людей, которые изменили карьеру с ShuMe
        </Text>

        <View style={styles['reviews__grid']}>
          {REVIEWS.map((review, i) => (
            <ReviewCard key={i} review={review} index={i} />
          ))}
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  'reviews': {
    paddingVertical: 80,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },

  'reviews__inner': {
    maxWidth: 1160,
    alignSelf: 'center',
    width: '100%',
  },

  'reviews__title': {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -1,
    lineHeight: 38,
    marginBottom: 10,
  },

  'reviews__sub': {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textSub,
    lineHeight: 26,
    marginBottom: 36,
  },

  'reviews__grid': {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },

  'review-card': {
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    borderRadius: radii.card,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.055)',
    flex: 1,
    minWidth: 260,
    justifyContent: 'space-between',
  },

  'review-card__top': {
    marginBottom: 18,
  },

  'review-card__stars': {
    fontSize: 13,
    color: colors.pink,
    letterSpacing: 2,
    marginBottom: 10,
  },

  'review-card__text': {
    fontSize: 14,
    fontWeight: '400',
    color: colors.text,
    lineHeight: 24,
  },

  'review-card__author': {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },

  'review-card__avatar': {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.pinkSoft,
    borderWidth: 1,
    borderColor: 'rgba(255, 143, 177, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  'review-card__avatar-text': {
    fontSize: 11,
    fontWeight: '700',
    color: colors.pink,
    letterSpacing: 0.5,
  },

  'review-card__name': {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: -0.1,
  },

  'review-card__role': {
    fontSize: 12,
    fontWeight: '400',
    color: colors.textLabel,
    marginTop: 2,
  },
});
