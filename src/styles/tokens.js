// src/styles/tokens.js
// Аналог CSS-переменных (:root { --pink: ... })

export const colors = {
  bg:          '#ffeaf2',
  bgEnd:       '#ffdbe9',
  card:        '#ffffff',
  text:        '#1d1d1f',
  textSub:     '#6e6e73',
  textLabel:   '#86868b',
  textCaption: '#515154',
  pink:        '#ff8fb1',
  pinkHover:   '#ff6f9d',
  pinkSoft:    'rgba(255, 143, 177, 0.10)',
  divider:     'rgba(0, 0, 0, 0.08)',
  white:       '#ffffff',
  sectionWhite: 'rgba(255, 255, 255, 0.45)',
};

export const radii = {
  card: 24,
  btn:  16,
  tag:  8,
  icon: 12,
  avatar: 19,
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 24,
    elevation: 6,
  },
  cardLg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.10,
    shadowRadius: 36,
    elevation: 10,
  },
  btnPink: {
    shadowColor: '#ff8fb1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.38,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Градиенты курсов (цвет верхней полоски карточки)
export const courseColors = {
  1: ['#ffb3cc', '#ff8fb1'],
  2: ['#ffd580', '#ffb830'],
  3: ['#a8e6cf', '#56c596'],
  4: ['#90caf9', '#42a5f5'],
  5: ['#ce93d8', '#ab47bc'],
  6: ['#f48fb1', '#e91e63'],
};
