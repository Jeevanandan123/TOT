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

const Privacy = () => {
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

          <Text style={styles.title}>1. Introduction</Text>
          <Text style={styles.text}>
            Welcome to FM (Facility Management). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the application.
          </Text>

          <Text style={styles.title}>2. Information We Collect</Text>
           <Text style={styles.text}>
We may collect information about you in a variety of ways. The information we may collect via the application includes:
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

          <Text style={styles.title}>3. Use of Your Information</Text>
          <Text style={styles.text}>
           Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. We may use information collected about you to:
          </Text>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Privacy;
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