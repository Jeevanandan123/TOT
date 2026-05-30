import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';


const PaySlipDetails = () => {
        const navigation = useNavigation();

  const Info = ({ label, value }) => (
    <View style={styles.infoBox}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  const Row = ({ label, value, bold, red }) => (
    <View style={styles.rowBetween}>
      <Text style={[styles.rowLabel, bold && styles.bold]}>
        {label}
      </Text>
      <Text
        style={[
          styles.rowValue,
          bold && styles.bold,
          red && { color: 'red' },
        ]}
      >
        {value}
      </Text>
    </View>
  );
  return (
    <SafeAreaView style={styles.container}>

      {/* 🔹 HEADER */}
      <View style={styles.header}>
        {/* 👉 replace with back icon */}
        {/* <Text style={styles.back}>{'‹'}</Text>

        <Text style={styles.headerTitle}>February 2026</Text> */}
        <View style={[styles.row, {
          marginTop: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }]}>
          {/* <Text style={{ fontSize: 20 }}>🏢</Text> */}
          <TouchableOpacity
            // style={styles.back}
            style={styles.backBtn}
            onPress={() => {
              navigation.goBack();
            }}
          >
            <Image
              source={require('../images/back.png')} // your icon only
              style={{
                width: 20, height: 20, marginRight: 10
                //   marginTop: 20,
              }}

            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}> February 2026</Text>
        </View>
        {/* 👉 replace with download icon */}
        <TouchableOpacity style={styles.downloadIcon}>
          <Feather
            name={'download'}
            size={20}
            color={Colors.primary}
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
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* 🔹 COMPANY CARD */}
        <View style={styles.companyCard}>
          <View style={styles.companyRow}>

            {/* 👉 replace with logo */}
            <View style={styles.logoBox}>
              {/* <Text style={{ color: '#fff' }}>💧</Text> */}
              <Image
                source={require('../images/flood.png')} // your icon only
                style={{
                  width: 30, height: 30, borderRadius: 15
                }}

              />

            </View>

            <View>
              <Text style={styles.companyName}>
                TOT Hygiene Pvt. Ltd.
              </Text>
              <Text style={styles.companySub}>
                Facility Management Services
              </Text>
            </View>
          </View>

          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.smallText}>Wage Period:</Text>
              <Text style={styles.valueText}>
                01 February – 28 February 2026
              </Text>
            </View>

            <View>
              <Text style={styles.paidText}>Paid on</Text>
              <Text style={styles.paidText}>
                01 Mar 2026
              </Text>
            </View>
          </View>
        </View>

        {/* 🔹 EMPLOYEE INFO */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EMPLOYEE INFORMATION</Text>

          <View style={styles.grid}>
            <Info label="Name" value="Arjun Sharma" />
            <Info label="Employee ID" value="TOT-WC-0042" />
            <Info label="Designation" value="Operations Executive" />
            <Info label="Dept / Site" value="Operations" />
            <Info label="Date of Joining" value="15 Mar 2022" />
            <Info label="Days Worked" value="28 / 28" />
            <Info label="LOP Days" value="0" />
            <Info label="UAN" value="100XXXXXXXXXX" />
          </View>
        </View>

        {/* 🔹 EARNINGS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EARNINGS</Text>

          <Row label="Basic Salary" value="₹22,500" />
          <Row label="Dearness Allowance (DA)" value="₹4,500" />
          <Row label="House Rent Allowance (HRA)" value="₹11,250" />
          <Row label="Other Allowance" value="₹6,750" />

          <View style={styles.divider} />

          <Row label="Gross Earnings" value="₹45,000" bold />
        </View>

        {/* 🔹 DEDUCTIONS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DEDUCTIONS</Text>

          <Row label="Employee PF (EPF)" value="- ₹2,700" red />
          <Row label="ESI Contribution" value="- ₹844" red />
          <Row label="Other Deductions" value="- ₹1,006" red />

          <View style={styles.divider} />

          <Row label="Total Deductions" value="₹4,550" bold red />
        </View>

      </ScrollView>

      {/* 🔹 FIXED BUTTON */}
      <TouchableOpacity style={styles.bottomBtn}>

        <Feather
          name={'download'}
          size={20}
          color={Colors.white}
        />
        <Text style={styles.bottomText}> Download PDF</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default PaySlipDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  back: {
    fontSize: 22,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    // marginTop: 10
  },

  downloadIcon: {
    backgroundColor: '#E3F2FD',
    marginTop: 15,
    padding: 10,
    borderRadius: 20,
  },

  companyCard: {
    backgroundColor: '#BFD7EA',
    margin: 16,
    padding: 16,
    borderRadius: 16,
  },

  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  logoBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  companyName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },

  companySub: {
    fontSize: 13,
    color: Colors.primary,
  },

  smallText: {
    fontSize: 12,
    color: Colors.grey,
  },

  valueText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.grey,

  },

  paidText: {
    fontSize: 13,
    fontWeight: '700',
    color: "#1B5E20",
  },

  section: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,

    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 12,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  infoBox: {
    width: '50%',
    marginBottom: 10,
  },

  infoLabel: {
    fontSize: 11,
    color: '#64748B',
  },

  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  rowLabel: {
    fontSize: 14,
    color: '#334155',
  },

  rowValue: {
    fontSize: 14,
    color: '#0F172A',
  },

  bold: {
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 10,
  },

  bottomBtn: {
    backgroundColor: Colors.primary,
    margin: 16,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',

    elevation: 4,
  },

  bottomText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});