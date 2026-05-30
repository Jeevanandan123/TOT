import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';

const TrainingDetails = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const training = route?.params?.training || {};

  return (
    <SafeAreaView style={styles.container}>
      
      {/* 🔹 HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../images/back.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Training Details</Text>
      </View>

      <ScrollView>

        {/* 🔹 CARD */}
        <View style={styles.card}>

          <Text style={styles.title}>
            {training.title || 'No Title'}
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {training.category || 'N/A'}
            </Text>
          </View>

          {/* DATE */}
          <View style={styles.row}>
            <Image
              source={require('../images/attendence.png')}
              style={styles.icon}
              tintColor="#1565C0"
            />
            <Text style={styles.value}>
              {training.date || '-'}
            </Text>
          </View>

          {/* TIME */}
          <View style={styles.row}>
            <Image
              source={require('../images/leave.png')}
              style={styles.icon}
              tintColor="#1565C0"
            />
            <Text style={styles.value}>
              {training.time || '-'}
            </Text>
          </View>

          {/* DESCRIPTION */}
          <Text style={styles.label}>Description</Text>
          <Text style={styles.desc}>
            {training.description || 'No description available'}
          </Text>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default TrainingDetails;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.white,
    
  },

  backIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
    marginTop:20
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.black,
    marginTop:20
  },

  card: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 16,
    elevation: 4,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
  },

  badge: {
    backgroundColor: '#EAF2FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },

  badgeText: {
    color: '#2563EB',
    fontWeight: '600',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  icon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },

  label: {
    marginTop: 10,
    color: '#6B7280',
    fontWeight: '600',
  },

  value: {
    fontSize: 15,
    fontWeight: '600',
  },

  desc: {
    marginTop: 6,
    color: '#444',
    lineHeight: 20,
  },
});