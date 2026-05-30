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

import Feather from 'react-native-vector-icons/Feather';
import { useToast } from 'react-native-toast-notifications';
import axios from 'axios';
import { APPURL, getHeaders, createApiClient } from '../config/general';
import { MOCK_USERS } from '../config/mockUsers';
const LoginScreen = () => {
  const toast = useToast();
  const [empId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const userData = await AsyncStorage.getItem('@user_data');
      const token = await AsyncStorage.getItem('@auth_token');

      if (userData && token) {
        navigation.replace('DashboardScreen');
      }
    } catch (error) {
      console.error('Auth check error:', error);
    }
  };


  // const handleLogin = async () => {
  //   // ✅ 1. VALIDATION FIRST (NO LOADING HERE)
  //   if (!empId || !password) {
  //     toast.show('Please enter Employee ID and Password', {
  //       type: 'danger',
  //     });
  //     return;
  //   }

  //   // ✅ 2. START LOADING AFTER VALIDATION
  //   setLoading(true);

  //   try {
  //     // 🔥 MOCK LOGIN
  //     const user = MOCK_USERS.find(
  //       (u) => u.empId === empId && u.password === password
  //     );

  //     if (!user) {
  //       toast.show('Invalid credentials', {
  //         type: 'danger',
  //       });
  //       return;
  //     }

  //     // ✅ STORE DATA
  //     await AsyncStorage.setItem('@auth_token', 'dummy-token');
  //     await AsyncStorage.setItem('@user_data', JSON.stringify(user));
  //     await AsyncStorage.setItem('@user_role', user.role);

  //     // ✅ SUCCESS TOAST (optional)
  //     // toast.show('Login successful', {
  //     //   type: 'success',
  //     // });

  //     // 🔁 NAVIGATION
  //     navigation.replace('DashboardScreen');

  //   } catch (error) {
  //     toast.show('Something went wrong', {
  //       type: 'danger',
  //     });
  //   } finally {
  //     // ✅ ALWAYS STOP LOADING
  //     setLoading(false);
  //   }
  // };

  const handleLogin = async () => {
    if (!empId || !password) {
      toast.show('Please enter Employee ID and Password', {
        type: 'danger',
      });
      return;
    }

    setLoading(true);

    try {
      const apiClient = createApiClient();

      let payload = {
        empId: empId,
        password: password
      };

      const response = await apiClient.post(APPURL.ENDPOINTS.LOGIN, payload);

      const { access_token, employee } = response.data;

      // store
      await AsyncStorage.setItem('@auth_token', access_token);
      await AsyncStorage.setItem('@empId', employee.empId);
      await AsyncStorage.setItem('@user_data', JSON.stringify(employee));

      // ✅ 🔥 CHECK PASSWORD FLAG
      // const isUpdated = await AsyncStorage.getItem('@password_updated');

      // if (!isUpdated) {
      //   navigation.replace('UpdatePassword', {
      //     employeeId: employee.empId,
      //   });
      // } else {
      //   navigation.replace('DashboardScreen');
      // }
        navigation.replace('DashboardScreen');


    } catch (error) {
      console.log("error-->",error)
      toast.show(
        error?.response?.data?.message || 'Login failed',
        { type: 'danger' }
      );
    } finally {
      setLoading(false);
    }
  };
  //   const handleLogin = async () => {
  //   if (!employeeId || !password) {
  //     toast.show('Please enter Employee ID and Password', {
  //       type: 'danger',
  //     });
  //     return;
  //   }

  //   setLoading(true);

  //   try {


  //     // Using the API client (Recommended)
  //     const apiClient = createApiClient();
  //     let payload = {
  //       empId: employeeId,
  //       password: password
  //     };
  //     console.log("payload-->",payload)

  //     const response = await apiClient.post(APPURL.ENDPOINTS.LOGIN, payload);
  //     console.log("APPURL.ENDPOINTS.LOGIN-->",APPURL.ENDPOINTS.LOGIN)
  //     console.log('response.data.message--->:', response.data.message);

  //     const { access_token, employee } = response.data;

  //     // STORE DATA
  //     await AsyncStorage.setItem('@auth_token', access_token);
  //     await AsyncStorage.setItem('@empId', employee.empId);
  //     await AsyncStorage.setItem('@user_data', JSON.stringify(employee));

  //     toast.show( response?.data?.message ||'Login Successful', {
  //       type: 'success',
  //     });

  //     navigation.replace('UpdatePassword',{
  //       employeeId: employee.empId,
  //     });

  //   } catch (error) {
  //     console.log('ERROR-->:', error?.response?.data || error.message);

  //     toast.show(
  //       error?.response?.data?.message || 'Login failed',
  //       { type: 'danger' }
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };


  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={[styles.header, {
          marginTop: 30,
          paddingLeft: 10
        }]}>
          <Image
            source={require('../images/Container.png')} // your icon only
            style={styles.logo}
          />
          <View style={{ marginTop: -5 }}>
            <Text style={styles.smallTitle}>TOT HYGIENE</Text>
            <Text style={styles.portal}>FMS Employee Portal</Text>
          </View>
        </View>
        <View style={styles.wrapper}>

          {/* Header */}


          {/* Welcome */}
          <View style={{ paddingLeft: 24, paddingRight: 24 }}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />
          <View style={{ paddingLeft: 24, paddingRight: 24 }}>

            {/* Inputs */}
            <Text style={[styles.label, {}]}>Employee ID</Text>
            <TextInput
              style={styles.input}
              placeholder="TOT-WC-0042"
              value={empId}
              onChangeText={setEmployeeId}
            />

            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordBox}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Pass@1234"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Feather name={!showPassword ? 'eye-off' : 'eye'} size={20} color="#888" />
              </TouchableOpacity>
            </View>


            {/* Forgot */}
            <TouchableOpacity style={styles.forgotWrap}
              onPress={() => navigation.navigate('ForgotPassword')}
            >
              <Text style={styles.forgot}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Button */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Sign In  →</Text>
              )}
            </TouchableOpacity>

          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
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

  forgotWrap: {
    alignItems: 'flex-end',
    marginBottom: 24,
    marginTop: 8,
  },
  forgot: {
    color: Colors.primary, // was #1B2A57
    fontWeight: '600',
  },

  button: {
    backgroundColor: Colors.primary, // was #0F2350
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.white, // was #fff
    fontWeight: '600',
    fontSize: 16,
  },
});