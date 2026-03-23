// App.jsx — корневой компонент
// ScrollView = аналог <main>, LinearGradient фон через inline стиль
import React, { useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { colors } from './src/styles/tokens';
import Nav         from './src/components/Nav';
import Hero        from './src/components/Hero';
import Courses     from './src/components/Courses';
import Advantages  from './src/components/Advantages';
import Reviews     from './src/components/Reviews';
import CTA         from './src/components/CTA';
import Footer      from './src/components/Footer';

export default function App() {
  const scrollRef = useRef(null);

  // Простая навигация по секциям (аналог href="#courses")
  // В RN нет якорей — скроллим до позиции вручную
  const sectionPositions = useRef({});

  const handleScrollTo = (sectionId) => {
    const y = sectionPositions.current[sectionId];
    if (y !== undefined && scrollRef.current) {
      scrollRef.current.scrollTo({ y, animated: true });
    }
  };

  const onSectionLayout = (sectionId) => (event) => {
    sectionPositions.current[sectionId] = event.nativeEvent.layout.y;
  };

  return (
    <SafeAreaView style={styles['app']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />

      {/* Навбар — поверх скролла, фиксированный */}
      <View style={styles['app__nav']}>
        <Nav onScrollTo={handleScrollTo} />
      </View>

      {/* Основной контент */}
      <ScrollView
        ref={scrollRef}
        style={styles['app__scroll']}
        contentContainerStyle={styles['app__content']}
        showsVerticalScrollIndicator={false}
      >
        <Hero />

        <View onLayout={onSectionLayout('courses')}>
          <Courses />
        </View>

        <View onLayout={onSectionLayout('advantages')}>
          <Advantages />
        </View>

        <View onLayout={onSectionLayout('reviews')}>
          <Reviews />
        </View>

        <CTA />
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  'app': {
    flex: 1,
    backgroundColor: colors.bg,
  },

  'app__nav': {
    position: 'absolute',
    top: 52,
    left: 16,
    right: 16,
    zIndex: 1000,
    alignItems: 'center',
  },

  'app__scroll': {
    flex: 1,
  },

  'app__content': {
    backgroundColor: colors.bg,
  },
});
