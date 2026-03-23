// src/components/Courses.jsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { colors, radii, shadows } from '../styles/tokens';
import { courseColors } from '../styles/tokens';
import useReveal from './useReveal';

const COURSES = [
  {
    colorNum: 1, tag: 'Маркетинг',
    title: 'Маркетплейс образовательных программ',
    author: 'Анна Козлова',
    rating: '4.9', reviews: '2 341',
    price: '4 900 ₽',
  },
  {
    colorNum: 2, tag: 'Стратегия',
    title: 'ShuMeTech: как запустить онлайн-школу',
    author: 'Дмитрий Орлов',
    rating: '4.8', reviews: '1 872',
    price: '6 500 ₽',
  },
  {
    colorNum: 3, tag: 'Монетизация',
    title: 'Монетизация образовательного контента',
    author: 'Елена Иванова',
    rating: '4.7', reviews: '1 104',
    price: '3 900 ₽',
  },
  {
    colorNum: 4, tag: 'Продвижение',
    title: 'Продвижение курсов в интернете',
    author: 'Михаил Сидоров',
    rating: '4.9', reviews: '988',
    price: '5 200 ₽',
  },
  {
    colorNum: 5, tag: 'B2B',
    title: 'Корпоративное обучение: B2B продажи',
    author: 'Ольга Нечаева',
    rating: '4.8', reviews: '763',
    price: '7 800 ₽',
  },
  {
    colorNum: 6, tag: 'Аналитика',
    title: 'Аналитика образовательных продуктов',
    author: 'Игорь Белов',
    rating: '4.6', reviews: '541',
    price: '4 100 ₽',
  },
];

function CourseCard({ course, index }) {
  const { animStyle, trigger } = useReveal(index * 70);

  const coverColor = courseColors[course.colorNum] ?? ['#ff8fb1', '#ff8fb1'];

  return (
    <Animated.View
      style={[styles['course-card'], animStyle]}
      onLayout={() => trigger()}
    >
      {/* Цветная полоска сверху */}
      <View
        style={[
          styles['course-card__cover'],
          { backgroundColor: coverColor[1] },
        ]}
      />

      <View style={styles['course-card__body']}>
        <View style={styles['course-card__tag-wrap']}>
          <Text style={styles['course-card__tag']}>{course.tag}</Text>
        </View>

        <Text style={styles['course-card__title']}>{course.title}</Text>
        <Text style={styles['course-card__author']}>{course.author}</Text>

        <View style={styles['course-card__footer']}>
          <View style={styles['course-card__rating']}>
            <Text style={styles['course-card__stars']}>★★★★★</Text>
            <Text style={styles['course-card__rating-val']}>{course.rating}</Text>
            <Text style={styles['course-card__reviews']}>({course.reviews})</Text>
          </View>
          <Text style={styles['course-card__price']}>{course.price}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

export default function Courses() {
  const { animStyle, trigger } = useReveal();

  return (
    <Animated.View
      style={[styles['courses'], animStyle]}
      onLayout={() => trigger()}
      nativeID="courses"
    >
      <View style={styles['courses__inner']}>
        <View style={styles['courses__header']}>
          <Text style={styles['courses__title']}>Начни с лучшего</Text>
          <Text style={styles['courses__sub']}>
            Курсы, которые выбирают тысячи студентов каждую неделю
          </Text>
        </View>

        <View style={styles['courses__grid']}>
          {COURSES.map((course, i) => (
            <CourseCard key={i} course={course} index={i} />
          ))}
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  'courses': {
    paddingVertical: 80,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },

  'courses__inner': {
    maxWidth: 1160,
    alignSelf: 'center',
    width: '100%',
  },

  'courses__header': {
    marginBottom: 36,
  },

  'courses__title': {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -1,
    marginBottom: 8,
  },

  'courses__sub': {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textSub,
    lineHeight: 26,
  },

  'courses__grid': {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },

  'course-card': {
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.055)',
    overflow: 'hidden',
    width: '47%',
    minWidth: 280,
    flexGrow: 1,
    ...shadows.card,
  },

  'course-card__cover': {
    height: 5,
    width: '100%',
  },

  'course-card__body': {
    padding: 22,
  },

  'course-card__tag-wrap': {
    alignSelf: 'flex-start',
    backgroundColor: colors.pinkSoft,
    borderRadius: radii.tag,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
  },

  'course-card__tag': {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.pink,
  },

  'course-card__title': {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 22,
    letterSpacing: -0.2,
    marginBottom: 6,
  },

  'course-card__author': {
    fontSize: 13,
    fontWeight: '400',
    color: colors.textLabel,
    marginBottom: 16,
  },

  'course-card__footer': {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },

  'course-card__rating': {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  'course-card__stars': {
    fontSize: 12,
    color: colors.pink,
    letterSpacing: 1,
  },

  'course-card__rating-val': {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },

  'course-card__reviews': {
    fontSize: 12,
    fontWeight: '400',
    color: colors.textSub,
  },

  'course-card__price': {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.3,
  },
});
