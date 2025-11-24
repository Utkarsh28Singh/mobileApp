import { images } from '@/constants/images';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

const StartupSplash = () => {
  const opacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(0.9)).current;
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Intro animation: scale up slightly, then fade out
    Animated.sequence([
      Animated.parallel([
        Animated.timing(scale, { toValue: 1.05, duration: 600, useNativeDriver: true }),
      ]),
      Animated.delay(300),
      Animated.timing(opacity, { toValue: 0, duration: 450, useNativeDriver: true }),
    ]).start(() => setVisible(false));
  }, [opacity, scale]);

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { opacity }]}> 
      <Animated.Image
        source={images.mainAppLogo}
        style={[styles.logo, { transform: [{ scale }] }]}
        resizeMode="contain"
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width,
    height,
    zIndex: 9999,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: Math.min(240, width * 0.6),
    height: Math.min(240, width * 0.6),
  },
});

export default StartupSplash;
