import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';

const SettingsScreen = ({ navigation }) => {
  const nav = useNavigation();
  
  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              // Navigate to Login screen immediately
              const rootNav = navigation.getParent()?.getParent();
              if (rootNav) {
                rootNav.reset({
                  index: 0,
                  routes: [{ name: 'LoginScreen' }],
                });
              } else {
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'LoginScreen' }],
                });
              }
              
              // Clear AsyncStorage after navigation starts
              await AsyncStorage.removeItem('@user_data');
              await AsyncStorage.removeItem('@auth_token');
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };
  // useLayoutEffect(() => {
  //   loadUserData();
  // }, []);
  const MenuItem = ({ title, right, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={{ flexDirection: "row" }}>
        <Image
          source={require('../images/info.png')} // your icon only
          style={{
            width: 25, height: 25, marginRight:5
          }}

        />
        <Text style={styles.menuText}>{title}</Text>
      </View>


      <Text style={styles.menuRight}>{right || '›'}</Text>
    </TouchableOpacity>
  );
  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        {/* <Text style={styles.back}>‹</Text> */}
        <Text style={styles.title}>Account Settings</Text>
      </View>
       <View style={
              {
          height: 1,
          backgroundColor: Colors.grey, // was #E5E5E5
          opacity: 0.3,
              }
            } />

      {/* PROFILE CARD */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AS</Text>
        </View>

        <View>
          <Text style={styles.name}>Arjun Sharma</Text>
          <Text style={styles.sub}>TOT-WC-0042</Text>
        </View>
      </View>

      {/* MENU */}
      <View style={styles.menuCard}>

        <MenuItem
          title="Change Password"
          onPress={() => navigation.navigate('ChangePassword')}
        />

        <MenuItem title="Privacy Policy" />
        <MenuItem title="Terms & Conditions" />

        <MenuItem title="App Version" right="v2.0.1 (Build 24)" />

      </View>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logout} onPress={handleLogout}>
        <Image
          source={require('../images/logout.png')} // your icon only
          style={{
            width: 25, height: 25, marginRight: 5
          }}

        />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default SettingsScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,

    backgroundColor: Colors.white,
  },

  back: {
    fontSize: 22,
    marginRight: 10,
  },

  title: {
    fontSize: 18,
    marginTop: 20,
    fontWeight: '700',
  },

  profileCard: {
    backgroundColor: Colors.white,
    margin: 16,
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',

    elevation: 3,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.lightBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  avatarText: {
    color: '#fff',
    fontWeight: '700',
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
  },

  sub: {
    fontSize: 12,
    color: '#6B7280',
  },

  menuCard: {
    backgroundColor: Colors.white,
    // margin: 16,
    marginLeft: 16, marginRight: 16,
    borderRadius: 16,

    elevation: 3,
  },

  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  menuText: {
    fontSize: 15,
    fontWeight: '600',
  },

  menuRight: {
    color: '#9CA3AF',
  },

  logout: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    margin: 16,
    padding: 16,
    borderRadius: 10,

    elevation: 3,
  },

  logoutText: {
    color: 'red',
    fontWeight: '600',
  },
});