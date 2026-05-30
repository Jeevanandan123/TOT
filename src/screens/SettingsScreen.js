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
  Modal
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation,useRoute } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';

const SettingsScreen = ({ navigation }) => {
  const nav = useNavigation();
  const [logoutModal, setLogoutModal] = useState(false);

const route = useRoute();

const { name, empId } = route.params;


  const confirmLogout = async () => {
    console.log("Confirm click ------->")
    try {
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

      // await AsyncStorage.removeItem('@user_data');
      // await AsyncStorage.removeItem('@auth_token');


      await AsyncStorage.removeItem('@auth_token');
      await AsyncStorage.removeItem('@user_data');
      await AsyncStorage.removeItem('@user_role');


    } catch (error) {
      console.error('Logout error:', error);
    }
  };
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
  const MenuItem = ({ title, right, onPress, icon }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={{ flexDirection: "row" }}>
        {/* <Image
          source={require('../images/info.png')} // your icon only
          style={{
            width: 25, height: 25, marginRight:5
          }}

        /> */}
        <Image
          source={icon} // ✅ dynamic icon
          style={{ width: 25, height: 25, marginRight: 8 }}
        />
        <Text style={styles.menuText}>{title}</Text>
      </View>


      <Text style={styles.menuRight}>{right || '›'}</Text>
    </TouchableOpacity>
  );
  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      {/* <View style={styles.header}>
        <Text style={styles.back}>‹</Text>
        <Text style={styles.title}>Account Settings</Text>
      </View> */}
       <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Image
                  source={require('../images/back.png')}
                  style={{ width: 22, height: 22,
                     marginTop:20
                   }}
                />
              </TouchableOpacity>
      
              <Text style={styles.headerTitle}>Account Settings</Text>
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
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.sub}>{empId}</Text>
        </View>
      </View>

      {/* MENU */}
      <View style={styles.menuCard}>

        <MenuItem
          title="Change Password"
          icon={require('../images/lock.png')}
          onPress={() => navigation.navigate('ChangePassword')}
        />

        <MenuItem title="Privacy Policy"
          icon={require('../images/shield.png')}
          onPress={() => navigation.navigate('Privacy')}
        />
        <MenuItem title="Terms & Conditions"
          onPress={() => navigation.navigate('Terms')}

          icon={require('../images/notes.png')}
        />

        <MenuItem title="App Version" right="v2.0.1 (Build 24)"
          icon={require('../images/info.png')}
        />

      </View>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logout}

        onPress={() => setLogoutModal(true)}
      >
        <View style={{ flexDirection: "row" }}>


          <Image
            source={require('../images/logout.png')} // your icon only
            style={{
              width: 25, height: 25, marginRight: 5
            }}

          />
          <Text style={styles.logoutText}>Logout</Text>
        </View>

        <Text style={{
          color: "red", fontSize: 15,
          marginRight: 5
        }}>{'›'}</Text>

      </TouchableOpacity>
      <Modal
        visible={logoutModal}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>

          {/* CLICK OUTSIDE CLOSE */}
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setLogoutModal(false)}
          />

          {/* BOTTOM SHEET */}
          <View style={styles.modalContainer}>

            <Text style={styles.modalTitle}>Logout</Text>
            <Text style={styles.modalSubtitle}>
              Are you sure you want to log out?
            </Text>

            <View style={styles.modalButtons}>

              {/* CANCEL */}
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setLogoutModal(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              {/* LOGOUT */}
              <TouchableOpacity
                style={styles.logoutBtn}
                onPress={confirmLogout}
              >
                <Text style={styles.logoutBtnText}>Logout</Text>
              </TouchableOpacity>

            </View>
          </View>
        </View>
      </Modal>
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
    padding: 16,
   backgroundColor:Colors.white
    
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
     marginTop:20
  },
  back: {
    fontSize: 22,
    marginRight: 10,
     marginTop: 20,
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
    justifyContent: "space-between",

    elevation: 3,
  },

  logoutText: {
    color: 'red',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },

  modalSubtitle: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 8,
    marginBottom: 20,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 10,
  },

  cancelText: {
    fontWeight: '600',
    color: '#374151',
  },

  logoutBtn: {
    flex: 1,
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  logoutBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
});