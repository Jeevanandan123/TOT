import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const LeaveSuccess = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>

      {/* 🔹 HEADER */}
      {/* <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Support</Text>
      </View> */}
        <View style={styles.header}>
                          {/* <TouchableOpacity style={styles.backBtn}>
                <Text style={{ fontSize: 18 }}>←</Text>
              </TouchableOpacity> */}
                          <TouchableOpacity
                              // style={styles.back}
                              style={{
                                // padding:5
                              }}
                              onPress={() => {
                                  navigation.goBack();
                              }}
                          >
                              <Image
                                  source={require('../images/back.png')} // your icon only
                                  style={{
                                      width: 25, height: 25, marginTop: 15, 
                                  }}
      
                              />
                          </TouchableOpacity>
      
                          <TouchableOpacity onPress={() => {
                              navigation.goBack();
                          }}>
                              <Text style={styles.title}>Leave Apply</Text>
                             
                          </TouchableOpacity>
      
      
                      </View>

      <View style={styles.divider} />

      {/* 🔹 CONTENT */}
      <View style={styles.content}>

        {/* ICON */}
        <View style={styles.iconWrapper}>
          <Image
            source={require('../images/ApplyLeaveForm.png')} // ✅ use your check icon
            style={styles.icon}
          />
        </View>

        {/* TITLE */}
        <Text style={styles.title}>Leave Applied!</Text>

        {/* SUBTEXT */}
        <Text style={styles.subtitle}>
          Your CL leave for 1 day has been submitted for approval.
        </Text>

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => 
            // navigation.goBack()
navigation.navigate('LeaveMain')

          }
        >
          <Text style={styles.buttonText}>Back to Requests</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

export default LeaveSuccess;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
     flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
  },

  back: {
    fontSize: 20,
    marginRight: 10,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.black,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.grey,
    opacity: 0.3,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  iconWrapper: {
    width: 110,
    height: 110,
    borderRadius: 60,
    // backgroundColor: '#E6F4EA', // light green bg
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom: 20,
  },

  icon: {
    width: 100,
    height: 100,
    // tintColor: '#2E7D32',
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.black,
    marginTop: 10,
  },

  subtitle: {
    textAlign: 'center',
    fontSize: 14,
    color: Colors.grey,
    marginTop: 10,
    lineHeight: 20,
  },

  button: {
    marginTop: 30,
    backgroundColor: Colors.primary,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});