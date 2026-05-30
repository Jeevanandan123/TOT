import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Image
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import Feather from 'react-native-vector-icons/Feather';


// ✅ INPUT COMPONENT (OUTSIDE - VERY IMPORTANT)
const Input = ({ label, secure, toggle, value, onChange }) => (
  <View style={{ marginHorizontal: 16, marginTop: 16 }}>
    <Text style={{ marginBottom: 6, fontWeight: '600' }}>
      {label}
    </Text>

    <View style={styles.inputBox}>
      <TextInput
        secureTextEntry={secure}
        style={{ flex: 1 }}
        value={value}
        onChangeText={onChange}
        autoCorrect={false}
        autoCapitalize="none"
        blurOnSubmit={false}
      />

      <TouchableOpacity onPress={toggle}>
        <Feather
          name={secure ? 'eye-off' : 'eye'}
          size={20}
          color="#888"
          style={{
            marginRight:5
          }}
        />
      </TouchableOpacity>
    </View>
  </View>
);


const ChangePassword = () => {
  const navigation = useNavigation();

  // 🔐 secure toggle states
  const [currentSecure, setCurrentSecure] = useState(true);
  const [newSecure, setNewSecure] = useState(true);
  const [confirmSecure, setConfirmSecure] = useState(true);

  // input values
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>

  
        <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                      <Image
                        source={require('../images/back.png')}
                        style={{ width: 22, height: 22,
                           marginTop:20
                         }}
                      />
                    </TouchableOpacity>
            
                    <Text style={styles.headerTitle}>Change Password</Text>
                  </View>
  <View style={
        {
    height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
        }
      } />
      {/* INPUTS */}
      <Input
        label="Current Password"
        secure={currentSecure}
        toggle={() => setCurrentSecure(!currentSecure)}
        value={currentPassword}
        onChange={setCurrentPassword}
      />

      <Input
        label="New Password"
        secure={newSecure}
        toggle={() => setNewSecure(!newSecure)}
        value={newPassword}
        onChange={setNewPassword}
      />

      <Input
        label="Confirm New Password"
        secure={confirmSecure}
        toggle={() => setConfirmSecure(!confirmSecure)}
        value={confirmPassword}
        onChange={setConfirmPassword}
      />

      {/* REQUIREMENTS */}
      <View style={styles.requireBox}>
        <Text style={styles.reqTitle}>Password requirements:</Text>
        <Text style={styles.req}>✓ Minimum 8 characters</Text>
        <Text style={styles.req}>✓ Include at least one letter</Text>
        <Text style={styles.req}>✓ Include at least one number</Text>
      </View>

      {/* BUTTON */}
      <TouchableOpacity 
      onPress={


        ()=>{
          navigation.navigate('ChangeSuccess')
        }
      }
      style={styles.btn}>
        <Text style={styles.btnText}>Save Password</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default ChangePassword;


// 🎨 STYLES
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
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 5,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  requireBox: {
    backgroundColor: '#DCEAF5',
    margin: 16,
    padding: 16,
    borderRadius: 14,
  },

  reqTitle: {
    fontWeight: '700',
    marginBottom: 8,
    color:Colors.lightBlue
  },

  req: {
    color:Colors.grey,
    marginBottom: 4,
  },

  btn: {
    backgroundColor: Colors.primary,
    // margin: 16,
    marginLeft:16,marginRight:16,
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
  },

  btnText: {
    color: '#fff',
    fontWeight: '700',
  },
});