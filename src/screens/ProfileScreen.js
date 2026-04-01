import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';

const ProfileScreen = () => {
  const navigation = useNavigation();

  const InfoRow = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* 🔹 HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>

          {/* 👉 replace with your settings icon */}
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}
            style={{
    marginTop:10,

            }}
            >
          {/* <Text style={styles.icon}>⚙️</Text> */}

           <Image
                          source={require('../images/settings.png')} // your icon only
                          style={{
                            width: 25, height: 25, margin: 5,
                          }}
          
                        />
          </TouchableOpacity>
        </View>
  <View style={
        {
    height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
        }
      } />
        {/* 🔹 PROFILE CARD */}
        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            
            {/* AVATAR */}
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AS</Text>
            </View>

            {/* USER INFO */}
            <View>
              <Text style={styles.name}>Arjun Sharma</Text>
              <Text style={styles.empId}>TOT-WC-0042</Text>
              <Text style={styles.designation}>Operations Executive</Text>
            </View>

          </View>
        </View>

        {/* 🔹 PERSONAL INFO */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>PERSONAL INFORMATION</Text>

          <InfoRow label="Date of Birth" value="12 Aug 1994" />
          <InfoRow label="Gender" value="Male" />
          <InfoRow label="Blood Group" value="O+" />
          <InfoRow label="Mobile" value="+91 98765 43210" />
          <InfoRow label="Email" value="arjun.sharma@email.com" />
        </View>

        {/* 🔹 WORK INFO */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>WORK INFORMATION</Text>

          <InfoRow label="Date of Joining" value="15 Mar 2022" />
          <InfoRow label="Employment Type" value="Full Time" />
          <InfoRow label="Reporting Manager" value="Priya Nair" />
          <InfoRow label="Department" value="Operations" />
        </View>

        {/* 🔹 EMERGENCY */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>EMERGENCY CONTACT</Text>

          <InfoRow label="Name" value="Sunita Sharma" />
          <InfoRow label="Relationship" value="Spouse" />
          <InfoRow label="Mobile" value="+91 98765 11111" />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  title: {
    fontSize: 20,
    marginTop:10,

    fontWeight: '700',
    color: Colors.black,
  },

  icon: {
    fontSize: 20,
    
  },

  profileCard: {
    backgroundColor: Colors.white,
    margin: 16,
    padding: 16,
    borderRadius: 16,

    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.lightBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  avatarText: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: '700',
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },

  empId: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  designation: {
    fontSize: 13,
    color: '#6B7280',
  },

  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    paddingVertical: 10,

    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },

  label: {
    fontSize: 14,
    color: '#6B7280',
  },

  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
});