import React from 'react';
import { Image, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './HomeScreen';
import Attendance from './Attendance';
import LeaveScreen from './LeaveScreen';
import SettingsScreen from './SettingsScreen';
import ChangePassword from './ChangePassword';
import ForgotPassword from './ForgotPassword';
import ProfileScreen from './ProfileScreen';
import PaySlip from './PaySlip';
import PaySlipDetails from './PaySlipDetails';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Payslip Stack Navigator
const PayslipStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="PayslipList" component={PaySlip} />
    <Stack.Screen name="PaySlipDetails" component={PaySlipDetails} />
  </Stack.Navigator>
);

// Profile Stack Navigator
const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ProfileMain" component={ProfileScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
    <Stack.Screen name="ChangePassword" component={ChangePassword} />
    <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
  </Stack.Navigator>
);

const DashboardScreen = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        // 🔥 ICON USING IMAGE
        tabBarIcon: ({ focused }) => {
          let icon;

          if (route.name === 'Home') {
            icon = require('../images/home1.png');
          } else if (route.name === 'Attendance') {
            icon = require('../images/leave.png');
          } else if (route.name === 'Leave') {
            icon = require('../images/attendence.png');
          } else if (route.name === 'Profile') {
            icon = require('../images/profile.png');
          } else if (route.name === 'Payslip') {
            icon = require('../images/payslip.png');
          }

          return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      
      {/* 🔵 DOT */}
      {focused && (
        <View
          style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: Colors.lightBlue,
            marginBottom: 4,
          }}
        />
      )}

      {/* 🔥 ICON */}
      <Image
        source={icon}
        resizeMode="contain"
        style={{
          width: 25,
          height: 25,
          tintColor: focused ? Colors.lightBlue : Colors.grey,
        }}
      />
    </View>
  );
          // return (
          //   <Image
          //     source={icon}
          //     resizeMode="contain"
          //     style={{
          //       width: 25,
          //       height: 25,
          //       tintColor: focused ? Colors.lightBlue : Colors.grey,
          //     }}
          //   />
          // );
        },

        // 🎨 COLORS
        tabBarActiveTintColor: Colors.lightBlue,
        tabBarInactiveTintColor: Colors.grey,

        // 🧱 TAB BAR STYLE (MATCH SCREENSHOT)
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 1,
          borderTopColor: Colors.grey,
          height: 80,
          paddingBottom: 8,
          paddingTop: 6,
        },

        // 🔤 LABEL STYLE
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight:  "700",
          fontFamily: Fonts.rubikSemiBold,
          marginTop: 2,
        },

        // 📏 ITEM SPACING
        tabBarItemStyle: {
          // paddingVertical: 4,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen
        name="Attendance"
        component={Attendance}
      />

      <Tab.Screen
        name="Leave"
        component={LeaveScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileStack}
      />
       <Tab.Screen
        name="Payslip"
        component={PayslipStack}
      />
    </Tab.Navigator>
  );
};

export default DashboardScreen;