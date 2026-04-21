import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  RefreshControl,
  ActivityIndicator,
  SafeAreaView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';
import Icon from 'react-native-vector-icons/Ionicons';

const HomeScreen = () => {
    const navigation = useNavigation();
  
   useEffect(() => {
  const getToken = async () => {
    const token = await AsyncStorage.getItem('@auth_token');
    console.log("token-->", token);
  };

  getToken();
}, []);
    
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        {/* HEADER */}
        <View style={[styles.header, {
          backgroundColor: Colors.white
        }]}>
          <View style={{
            marginTop: 10
          }}>
            <Text style={styles.greeting}>Good Afternoon,</Text>
            <Text style={styles.name}>Arjun 👋</Text>
          </View>

          <View style={[styles.bell, {
            marginTop: 30,
            marginRight: 20
          }]}>
            <Icon name="notifications-outline" size={22} color={Colors.black} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </View>
        </View>
        <View style={styles.divider} />


        {/* DATE */}
        <Text style={styles.date}>Monday, 9 March 2026</Text>

        {/* ALERT */}
        <View style={styles.alertBox}>
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require('../images/Icon-2.png')} // your icon only
              style={{
                width: 15, height: 15, margin: 5,
              }}

            />
            <Text style={styles.alertText}>
              1 leave request pending approval
            </Text>

          </View>
          <Text style={{
               color: Colors.orange,
    margin: 2,
    fontWeight: '700',
          }}>
            View
          </Text>

        </View>



        {/* CHECK-IN CARD */}
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.row}>
              <View style={styles.greenDot} />
              <Text style={styles.checkText}>Checked In :</Text>
            </View>
            <Image
              source={require('../images/Icon-4.png')} // your icon only
              style={{
                width: 22, height: 22,
                tintColor: Colors.success
              }}

            />
          </View>
          <View style={{ flexDirection: "row", marginLeft: 20, marginRight: 20 }}>
            <Image
              source={require('../images/Icon-3.png')} // your icon only
              style={{
                width: 15, height: 15,
                marginTop: 10, marginRight: 10

              }}

            />
            <Text style={styles.location}>Koramangala, Bengaluru</Text>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.historyBtn}>
              <Image
                source={require('../images/Icon-5.png')} // your icon only
                style={{
                  width: 18, height: 18, margin: 5,
                }}

              />
              <Text style={{
                fontSize: 14,
                fontWeight: "700"
              }}>History</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.checkBtn}
            onPress={() => navigation.navigate('FaceCheckIn')}
            >
              <Image
                source={require('../images/Icon-6.png')} // your icon only
                style={{
                  width: 18, height: 18, margin: 5,
                }}

              />
              <Text style={styles.checkBtnText}>Face Check-In</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* LEAVE BALANCE */}
        {/* <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Leave Balance</Text>
          <Text style={styles.apply}>Apply  ›</Text>
        </View>

        <View style={styles.balanceRow}>
          {['8', '6', '12'].map((num, i) => (
            <View key={i} style={styles.balanceCard}>
              <Text style={styles.balanceNumber}>{num}</Text>
              <Text style={styles.balanceLabel}>
                {['CL', 'SL', 'EL'][i]}
              </Text>
            </View>
          ))}
        </View> */}

        {/* SALARY CARD */}
        <View style={styles.card}>
          <View style={{flexDirection:"row",justifyContent:"space-between"}}>
{/* <View> */}
          <Text style={styles.month}>February 2026</Text>

           <Text style={{
              color:Colors.white,
              fontSize:14,
              fontWeight:'600',
              backgroundColor:Colors.lightBlue,
              paddingTop:5,
              paddingBottom:5,
              paddingLeft:12,
              paddingRight:12,
              borderRadius:10

            }}> New</Text>
  </View>
          <Text style={styles.salary}>₹38,450</Text>
          <View style={{ flexDirection: "row" }}>


            <View style={{
              width: 8,
              height: 8,
              backgroundColor: Colors.success,
              borderRadius: 10,
              marginRight: 6,
              marginTop: 5
            }} />
            <Text style={styles.paid}> Paid · 01 Mar 2026</Text>
          </View>
        



            {/* <Text style={{
              color:Colors.white,
              fontSize:14,
              fontWeight:'600',
              backgroundColor:Colors.lightBlue,
              padding:10

            }}> New</Text>

</View> */}


          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.viewBtn}>
              <Text style={styles.viewBtnText}>View</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.downloadBtn}>
              <Text style={styles.downloadText}>Download</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* BOTTOM CARDS */}
        <View style={styles.bottomRow}>
          <View style={styles.purpleCard}>
            <Image
              source={require('../images/Container-4.png')} // your icon only
              style={{
                width: 40, height: 40, margin: 5,
              }}

            />
            <Text style={styles.bottomText}>Apply Leave</Text>
          </View>

          <View style={styles.blueCard}>
            <Image
              source={require('../images/Container-3.png')} // your icon only
              style={{
                width: 40, height: 40, margin: 5,
              }}

            />
            <Text style={styles.bottomText1}>View Payslips</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    paddingTop: 20,
    paddingLeft: 20,
    paddingRight: 20,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  greeting: {
    color: Colors.grey,
    fontSize: 14,
  },

  name: {
    fontSize: 20,
    color: Colors.black,
    fontWeight: '700'
  },

  bell: { position: 'relative' },
  divider: {
    height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
    marginBottom: 20,
  },

  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 5,
  },

  badgeText: {
    color: Colors.white,
    fontSize: 10,
  },

  date: {
    paddingHorizontal: 20,
    color: Colors.grey,
    marginBottom: 10,
  },

  alertBox: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
    padding: 14,
    borderRadius: 14,
    backgroundColor: Colors.warningBg,
    borderWidth: 1,
    borderColor: Colors.warning,
    flexDirection: "row",
    justifyContent: "space-between",

    // subtle elevation
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 2,
  },

  alertText: {
    color: Colors.orange,
    margin: 2,
    fontWeight: '500',


  },

  view: {
    color: Colors.warning,
  },

  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,

    // 🔥 elevation added
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  greenDot: {
    width: 12,
    height: 12,
    backgroundColor: Colors.success,
    borderRadius: 10,
    marginRight: 6,
  },

  checkText: {
    color: Colors.black,
    fontWeight: "700",
    fontSize: 14

  },

  location: {
    marginTop: 8,
    color: Colors.grey,
  },

  actionRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 10,
  },

  historyBtn: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: Colors.lightGrey,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: "center",
    borderColor: "#E8E8E8"
  },

  checkBtn: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  checkBtnText: {
    color: Colors.white,
    fontWeight: "700",
    fontSize: 14
  },

  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    // marginTop: 10,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700"
  },

  apply: {
    color: Colors.lightBlue,
    fontSize: 14,
    fontWeight: "700"

  },

  balanceRow: {
    flexDirection: 'row',
    marginTop: 10,
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 10,
    gap: 10,
  },

  balanceCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingVertical: 20,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },

  balanceNumber: {
    fontSize: 22,
    color: Colors.lightBlue,
    fontWeight: "700"
  },

  balanceLabel: {
    color: Colors.grey,
    fontSize: 14
  },

  month: {
    color: Colors.grey,
    fontSize: 14
  },

  salary: {
    fontSize: 24,
    marginVertical: 6,
    fontWeight: "700",
    marginTop:-5
  },

  paid: {
    color: Colors.grey,
    fontSize: 13,

  },

  viewBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },

  viewBtnText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: "600"
  },

  downloadBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: Colors.lightBlue,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  downloadText: {
    color: Colors.lightBlue,
    fontSize: 14,
    fontWeight: "600"

  },

  bottomRow: {
    flexDirection: 'row',
    margin: 20,
    marginTop:5,
    marginBottom:5,
    marginLeft:20,marginRight:20,
    gap: 10,
  },

  purpleCard: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: '#F3E5F5',
    padding: 10,
    borderRadius: 14,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },

  blueCard: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: '#E3F2FD',
    padding: 10,
    borderRadius: 14,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },

  bottomText: {
    color: "#7B1FA2",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 15

  },
  bottomText1: {
    color: Colors.lightBlue,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 15
  }
});