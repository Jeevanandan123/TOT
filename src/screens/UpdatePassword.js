import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';
import Icon from 'react-native-vector-icons/Ionicons';
import { APPURL, getHeaders, createApiClient } from '../config/general';

import Feather from 'react-native-vector-icons/Feather';
import { useToast } from 'react-native-toast-notifications';


const UpdatePassword = ({route}) => {  
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation();
  const toast = useToast();

  useEffect(() => {
   const employeeId = route?.params?.employeeId || '';
   console.log("employeeId-->",employeeId)
  }, );

 const handleUpdatPassword = async () => {
  if (!newPassword || !confirmPassword) {
    toast.show('Please enter New Password', { type: 'danger' });
    return;
  }

  setLoading(true);

  try {
    const apiClient = createApiClient();

    let payload = {
      empId: route?.params?.employeeId,
      newPassword: newPassword
    };

    const response = await apiClient.post(APPURL.ENDPOINTS.SETUP, payload);

    // ✅ 🔥 ADD THIS LINE HERE
    await AsyncStorage.setItem('@password_updated', 'true');

    toast.show(response?.data?.message || 'Password Updated', {
      type: 'success',
    });

    // Navigate back to login
    navigation.replace('LoginScreen');

  } catch (error) {
    toast.show(
      error?.response?.data?.message || 'Update failed',
      { type: 'danger' }
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={[styles.header,{
          marginTop:30,
          paddingLeft:10
        }]}>
            <Image
              source={require('../images/Container.png')} // your icon only
              style={styles.logo}
            />
            <View style={{marginTop:-5}}>
              <Text style={styles.smallTitle}>TOT HYGIENE</Text>
              <Text style={styles.portal}>FMS Employee Portal</Text>
            </View>
          </View>
        <View style={styles.wrapper}>

          {/* Header */}
          

          {/* Welcome */}
          <View style={{paddingLeft:24,paddingRight:24}}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Update Password</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />
          <View style={{paddingLeft:24,paddingRight:24}}>

          {/* Inputs */}
          <Text style={[styles.label,{}]}>New Password</Text>
          <TextInput
            style={styles.input}
            placeholder="TOT-WC-0042"
            value={newPassword}
            onChangeText={setNewPassword}
          />

          <Text style={styles.label}>Re-Enter Password</Text>
          <View style={styles.passwordBox}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Pass@1234"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
             onPress={() => setShowPassword(!showPassword)}
             style={styles.eyeIcon}
            >
              <Feather name={!showPassword ? 'eye-off' : 'eye'} size={20} color="#888" />
            </TouchableOpacity>
          </View>
          {/* Button */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleUpdatPassword}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Update Password</Text>
            )}
          </TouchableOpacity>

          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default UpdatePassword;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white, // was #F5F6F8
  },
  wrapper: {
    // padding: 24,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginBottom: 32,
  },
  logo: {
    width: 80,
    height: 80,
    // borderRadius: 12,
    // marginRight: 12,
  },
  smallTitle: {
    fontSize: 12,
    color: Colors.grey,
    letterSpacing: 1,
  },
  portal: {
    fontSize: 14,
    color: Colors.black, // added
    fontWeight: '600',
  },

  title: {
    fontSize: 26,
    color: Colors.black, // added
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.grey, // was #888
    marginBottom: 20,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    color: Colors.black, // added
    marginBottom: 8,
    fontWeight: '600',
  },

  input: {
    backgroundColor: Colors.white, // was #fff
    borderRadius: 5,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.grey, // was #DDD
    marginBottom: 16,
  },

  passwordBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.grey,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 14,
    color: Colors.black, // added
  },

  eyeIcon: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },


  forgot: {
    color: Colors.primary, // was #1B2A57
    fontWeight: '600',
  },

  button: {
    backgroundColor: Colors.primary, // was #0F2350
    padding: 16,
    marginTop: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.white, // was #fff
    fontWeight: '600',
    fontSize: 16,
  },
});