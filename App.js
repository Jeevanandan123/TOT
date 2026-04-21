import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from './src/screens/LoginScreen';
import UpdatePassword from './src/screens/UpdatePassword';
import DashboardScreen from './src/screens/DashboardScreen';
import ForgotPassword from './src/screens/ForgotPassword';
import SplashScreen from './src/components/SplashScreen';
import SitesTasks from './src/screens/SitesTasks';
import { ToastProvider } from 'react-native-toast-notifications';
const Stack = createStackNavigator();

// Auth wrapper component
const AuthWrapper = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [initialRoute, setInitialRoute] = useState('LoginScreen');

  const handleSplashFinish = async () => {
    try {
      const userData = await AsyncStorage.getItem('@user_data');
      const token = await AsyncStorage.getItem('@auth_token');

      setShowSplash(false);
      setInitialRoute((userData && token) ? 'DashboardScreen' : 'LoginScreen');
    } catch (error) {
      setShowSplash(false);
      setInitialRoute('LoginScreen');
    }
  };

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="UpdatePassword" component={UpdatePassword} />
      <Stack.Screen name="DashboardScreen" component={DashboardScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />

    </Stack.Navigator>
  );
};

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <ToastProvider   
        placement={"bottom" || "top"}
        duration={5000}
        animationType={"slide-in" || "zoom-in"}
        animationDuration={250}
        style={{
          zIndex: 100,
          justifyContent: "center", marginBottom: 30,
        }}
        textStyle={{
          fontSize: 14,
          textAlign: 'center', 
          flexWrap: 'wrap', 
          width: '100%',
        }}
        successColor="#43A047"
        dangerColor="#C62828"
        warningColor="orange"
        offsetTop={50}
        swipeEnabled={true}
      >
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <NavigationContainer>
          <AuthWrapper />
        </NavigationContainer>
      </ToastProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
