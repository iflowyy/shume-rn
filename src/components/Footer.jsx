// src/components/Footer.jsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { colors } from '../styles/tokens';

const COLUMNS = [
  {
    heading: 'Каталог',
    links: ['Все курсы', 'Маркетинг', 'Дизайн', 'Программирование', 'Аналитика', 'B2B обучение'],
  },
  {
    heading: 'Аккаунт',
    links: ['Войти', 'Мои курсы', 'Сертификаты', 'Настройки', 'Подписка'],
  },
  {
    heading: 'Для бизнеса',
    links: ['Корпоративное обучение', 'Лицензии', 'Аналитика команды', 'Связаться с нами'],
  },
  {
    heading: 'Поддержка',
    links: ['Помощь', 'Блог', 'О нас', 'Политика конфиденциальности', 'Условия использования'],
  },
];

export default function Footer() {
  return (
    <View style={styles['footer']}>
      <View style={styles['footer__inner']}>

        {/* Колонки ссылок */}
        <View style={styles['footer__grid']}>
          {COLUMNS.map((col) => (
            <View key={col.heading} style={styles['footer__col']}>
              <Text style={styles['footer__col-heading']}>{col.heading}</Text>
              {col.links.map((link) => (
                <TouchableOpacity key={link} activeOpacity={0.6}>
                  <Text style={styles['footer__col-link']}>{link}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>

        {/* Нижняя строка */}
        <View style={styles['footer__bottom']}>
          <Text style={styles['footer__logo']}>
            Shu<Text style={styles['footer__logo-accent']}>Me</Text>
          </Text>
          <Text style={styles['footer__copy']}>© 2026 ShuMe. Все права защищены.</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  'footer': {
    paddingTop: 48,
    paddingBottom: 32,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },

  'footer__inner': {
    maxWidth: 1160,
    alignSelf: 'center',
    width: '100%',
  },

  'footer__grid': {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 32,
    paddingBottom: 32,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    marginBottom: 24,
  },

  'footer__col': {
    minWidth: 140,
    flex: 1,
  },

  'footer__col-heading': {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: 0.2,
    marginBottom: 12,
  },

  'footer__col-link': {
    fontSize: 13,
    fontWeight: '400',
    color: colors.textSub,
    marginBottom: 9,
    lineHeight: 20,
  },

  'footer__bottom': {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },

  'footer__logo': {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
  },

  'footer__logo-accent': {
    color: colors.pink,
  },

  'footer__copy': {
    fontSize: 12,
    fontWeight: '400',
    color: colors.textSub,
  },
});
