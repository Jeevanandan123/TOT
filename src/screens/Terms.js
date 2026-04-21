import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Color } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';
import { Colors } from '../assets/colors';

const Terms = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../images/back.png')}
            style={{ width: 22, height: 22,
               marginTop:20
             }}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Privacy Policy</Text>
      </View>
              <View style={styles.divider} />
      

      {/* CONTENT */}
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.card}>

          <Text style={styles.updated}>
            Last Updated: March 9, 2026
          </Text>

          <Text style={styles.title}>1. Acceptance of Terms</Text>
          <Text style={styles.text}>
            By accessing and using the FM (Facility Management) mobile application, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these Terms and Conditions, please do not use this application.
          </Text>

          <Text style={styles.title}>
            2. Use License
          </Text>
           <Text style={styles.text}>
            Permission is granted to temporarily access and use the FM application for personal, non-commercial purposes. This is the grant of a license, not a transfer of title, and under this license you may not:We may collect information about you in a variety of ways. The information we may collect via the application includes:
          </Text>
          <Text style={styles.subTitle}>Personal Data:</Text>
          <Text style={styles.text}>
           Personal Data: Personally identifiable information, such as your name, email address, phone number, and organization details that you voluntarily give to us when you register with the application.
          </Text>

          <Text style={styles.subTitle}>Usage Data:</Text>
          <Text style={styles.text}>
            Usage Data: Information our servers automatically collect when you access the app, such as your device type, operating system, access times, and the pages you have viewed.
          </Text>

          <Text style={styles.subTitle}>Location Data:</Text>
          <Text style={styles.text}>
           Location Data: With your permission, we may collect location data to help provide facility management services related to your premises.
          </Text>

          <Text style={styles.title}>3. User Account</Text>
          <Text style={styles.text}>
            To access certain features of the application, you may be required to create an account. You agree to:
          </Text>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Terms;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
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
  divider: {
    height: 1,
    backgroundColor: Colors.grey,
    opacity: 0.3,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,

    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  updated: {
    color: '#9CA3AF',
    marginBottom: 10,
  },

  title: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 12,
  },

  subTitle: {
    fontWeight: '600',
    marginTop: 6,
  },

  text: {
    color: '#4B5563',
    marginTop: 4,
    lineHeight: 20,
  },

  bullet: {
    marginLeft: 10,
    marginTop: 4,
    color: '#4B5563',
  },
});