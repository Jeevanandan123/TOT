import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    // Check auth status when splash starts
    const checkAuth = async () => {
      try {
        const userData = await AsyncStorage.getItem('@user_data');
        const token = await AsyncStorage.getItem('@auth_token');
        
        // Wait for splash duration, then call onFinish
        const timer = setTimeout(() => {
          onFinish();
        }, 2000);
        return () => clearTimeout(timer);
      } catch (error) {
        console.error('Auth check error:', error);
        // Still call onFinish even if there's an error
        const timer = setTimeout(() => {
          onFinish();
        }, 2000);
        return () => clearTimeout(timer);
      }
    };
    
    checkAuth();
  }, [onFinish]);

  return (
    <ImageBackground
      source={require('../images/SplashScreen.png')}
      style={styles.container}
      resizeMode="cover"
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SplashScreen;