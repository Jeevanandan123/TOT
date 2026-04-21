import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,Modal,ActivityIndicator
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';
import { APPURL, createApiClient } from '../config/general';
import AsyncStorage from '@react-native-async-storage/async-storage';


const ProfileScreen = () => {
  const navigation = useNavigation();
const [profile, setProfile] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const getProfile = async () => {
    try {
      const token = await AsyncStorage.getItem('@auth_token');

      // ✅ pass token here
      const apiClient = createApiClient(token);

      const response = await apiClient.get(APPURL.ENDPOINTS.PROFILE);

      console.log("PROFILE DATA --->", response.data);

      if (response.data && response.data.length > 0) {
        setProfile(response.data[0]); // first record
      }

    } catch (error) {
      console.log("PROFILE ERROR --->", error?.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  getProfile();
}, []);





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
{
  loading?
  <Modal
                supportedOrientations={['portrait', 'landscape']}
                transparent={true}
                visible={loading}
                onRequestClose={() => {
                  setLoading(false)
                }}>
                <View
                  style={{
                    flex: 1,
                    position: 'absolute',
                    backgroundColor: 'transparent',
                    justifyContent: 'center',
                    width: '100%',
                    height: '100%',
                  }}>
                  <View
                    style={{
                      alignSelf: 'center',
                      justifyContent: 'center',
                      height: '15%',
                      width: '30%',
                      backgroundColor: 'white',
                      borderRadius: 10,
                      marginBottom: 40,
                    }}>
                    <View style={{ marginTop: 0 }}>
                      <ActivityIndicator
                        size="large"
                        color={Colors.primary}
                      />
                    </View>
                  </View>
                </View>
              </Modal>

  :

       <>
    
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
              <Text style={styles.name}>
               {profile?.fullName || '---'}
              </Text>
              <Text style={styles.empId}>TOT-WC-0042</Text>
              <Text style={styles.designation}>{profile?.position || '---'}</Text>
            </View>

          </View>
        </View>

        {/* 🔹 PERSONAL INFO */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>PERSONAL INFORMATION</Text>

          <InfoRow label="Date of Birth" value={profile?.dob||'---'} />
          <InfoRow label="Gender" value={profile?.gender||'---'} />
          <InfoRow label="Blood Group" value={profile?.bloodGroup||'---'} />
          <InfoRow label="Mobile" value={profile?.mobile||'---'} />
          <InfoRow label="Email" value={profile?.email||'---'} />
        </View>

        {/* 🔹 WORK INFO */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>WORK INFORMATION</Text>

          <InfoRow label="Date of Joining" value={profile?.doj||'---'} />
          <InfoRow label="Employment Type" value={profile?.employmentType||'---'} />
          <InfoRow label="Reporting Manager" value={profile?.reportingManager||'---'} />
          <InfoRow label="Department" value={profile?.department||'---'} />
        </View>

        {/* 🔹 EMERGENCY */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>EMERGENCY CONTACT</Text>

          <InfoRow label="Name" value={profile?.emergencyContactName||'---'} />
          <InfoRow label="Relationship" value={profile?.emergencyContactRelationship||'---'} />
          <InfoRow label="Mobile" value={profile?.mobile2||'---'} />
        </View>
   </>    
}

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