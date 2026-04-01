import React from 'react';
import { Text } from 'react-native';

const TabBarIcon = ({ focused, name, color, size }) => {
  const getIcon = () => {
    switch (name) {
      case 'home':
        return focused ? '🏠' : '🏡';
      case 'camera':
        return focused ? '📸' : '📷';
      case 'settings':
        return focused ? '⚙️' : '🔧';
      case 'profile':
        return focused ? '👤' : '👥';
      default:
        return '📱';
    }
  };

  return <Text style={{ fontSize: size, color }}>{getIcon()}</Text>;
};

export default TabBarIcon;
