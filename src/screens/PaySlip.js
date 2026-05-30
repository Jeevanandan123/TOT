import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  Platform,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';
import Feather from 'react-native-vector-icons/Feather';

const DATA = [
  {
    id: '1',
    month: 'February 2026',
    paidOn: 'Paid on 01 Mar 2026',
    gross: '₹45,000',
    net: '₹38,450',
  },
  {
    id: '2',
    month: 'January 2026',
    paidOn: 'Paid on 01 Feb 2026',
    gross: '₹45,000',
    net: '₹36,650',
  },
  {
    id: '3',
    month: 'December 2025',
    paidOn: 'Paid on 01 Jan 2026',
    gross: '₹45,000',
    net: '₹38,450',
  },
  {
    id: '4',
    month: 'November 2025',
    paidOn: 'Paid on 01 Dec 2025',
    gross: '₹45,000',
    net: '₹38,450',
  },
];

const PaySlip = () => {
  const navigation = useNavigation();
  
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      
      {/* HEADER */}
      <View style={styles.rowBetween}>
        <View>
          <Text style={styles.month}>{item.month}</Text>
          <Text style={styles.paidOn}>{item.paidOn}</Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>✓ Paid</Text>
        </View>
      </View>

      {/* AMOUNT BOX */}
      <View style={styles.amountRow}>
        
        {/* GROSS */}
        <View style={styles.grossBox}>
          <Text style={styles.label}>GROSS</Text>
          <Text style={styles.amount}>{item.gross}</Text>
        </View>

        {/* NET */}
        <View style={styles.netBox}>
          <Text style={styles.netLabel}>NET PAY</Text>
          <Text style={styles.amount}>{item.net}</Text>
        </View>

      </View>

      {/* BUTTONS */}
      <View style={styles.buttonRow}>
        
        <TouchableOpacity 
          style={styles.viewBtn}
          onPress={() => navigation.navigate('PaySlipDetails')}
        >
          {/* 👉 replace with your eye icon */}
             <Feather
                    name={'eye'}
                    size={20}
                    color="#888"
                  />
          <Text style={styles.viewText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.downloadBtn}>
          {/* 👉 replace with your download icon */}
           <Feather
                    name={'download'}
                    size={20}
                    color={Colors.white}
                  />
          <Text style={styles.downloadText}> Download</Text>
        </TouchableOpacity>

      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>My Payslips</Text>
        <Text style={styles.empId}>TOT-WC-0042</Text>
      </View>
  <View style={
        {
    height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
        }
      } />
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default PaySlip;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    padding: 20,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.black,
    marginTop:10
  },

  empId: {
    fontSize: 14,
    marginTop:15,
    color: '#888',
    fontWeight: '500',
  },

  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 18,

    // 🔥 elevation (Android + iOS)
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  month: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },

  paidOn: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  badge: {
    // backgroundColor: '#E6F0FA',
    // paddingHorizontal: 12,
    // paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    color: '#1B5E20',
    backgroundColor:"#E8F5E9",
    fontWeight: '600',
    padding:10,
    borderRadius:15,
    fontSize: 12,
  },

  amountRow: {
    flexDirection: 'row',
    marginTop: 16,
  },

  grossBox: {
    flex: 1,
    backgroundColor: '#F2F4F7',
    padding: 14,
    borderRadius: 12,
    marginRight: 8,
  },

  netBox: {
    flex: 1,
    backgroundColor: '#DCEAF5',
    padding: 14,
    borderRadius: 12,
    marginLeft: 8,
  },

  label: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '400',
  },

  netLabel: {
    fontSize: 11,
    color: Colors.blue,
    fontWeight: '400',
  },

  amount: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
    color: '#111827',
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 16,
  },

  viewBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent:'center',
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 10,
    marginRight: 8,
    alignItems: 'center',
  },

  viewText: {
    color: '#374151',
    fontWeight: '700',
    marginLeft:5,
    marginTop:-5
  },

  downloadBtn: {
    flex: 1,
        flexDirection: 'row',
    justifyContent:'center',
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 10,
    marginLeft: 8,
    alignItems: 'center',
  },

  downloadText: {
    color: Colors.white,
    fontWeight: '600',
  },
});