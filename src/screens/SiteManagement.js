import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const SiteManagement = () => {
          const navigation = useNavigation();
  
  const [activeTab, setActiveTab] = useState('visit');

  return (
    <SafeAreaView style={styles.container}>

      {/* 🔹 HEADER */}
      {/* <View style={styles.header}>
        <Text style={styles.title}>Site Visit</Text>

        <View style={styles.locationBadge}>
          <Text style={styles.locationText}>📍 Infosys Campus</Text>
        </View>
      </View> */}

      <View style={styles.header}>
        <View style={{ flexDirection: "row", }}>
          <View style={[styles.row, {
            marginTop: 20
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
            <Text style={styles.headerTitle}> Site Management</Text>
          </View>

          <View style={[styles.assignBadge, {
            marginTop: 20,
            flexDirection: "row",
            backgroundColor: "#E3F2FD",
            marginLeft: "auto"
          }]}>
            <Image
              source={require('../images/location.png')} // your icon only
              style={{
                width: 15, height: 15,
                // marginTop: 3,
              }}

            />
            <Text style={styles.assignText}> Infosys Campus</Text>
          </View>
        </View>

        <View style={[styles.tabRow, {

        }]}>
          <TouchableOpacity
            // onPress={() => setActiveTab('visit')}
             onPress={() => 

              navigation.navigate('SiteRequire')
             }
            style={[
              styles.tabBtn,
              activeTab === 'visit' && styles.activeTab,
            ]}
          >
            <Image
              source={require('../images/Icon-6.png')} // your icon only
              style={{
                width: 18, height: 18, margin: 5,
              }}

            />
            <Text
              style={[
                styles.tabText,
                activeTab === 'visit' && styles.activeTabText,
              ]}
            >
              Site Visit
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
         onPress={() => 
                 navigation.navigate('TeamAttendance')
          }
            style={styles.disabledTab}
          >
            <Image
              source={require('../images/lock1.png')} // your icon only
              style={{
                width: 18, height: 18, margin: 5,

              }}
              tintColor={Colors.grey}

            />
            <Text style={styles.disabledText}>
              Team Attendance
            </Text>
          </TouchableOpacity>
        </View>

        {/* 🔹 FACE CHECK-IN BUTTON */}
        <TouchableOpacity style={styles.faceBtn}>
          <Image
            source={require('../images/Icon-6.png')} // your icon only
            style={{
              width: 18, height: 18, margin: 5,
            }}

          />
          <Text style={styles.faceText}>
            Face Check-Out
          </Text>
        </TouchableOpacity>


      </View>
      <View style={[styles.divider, {
        // marginBottom:10
      }]} />

      {/* <View style={[styles.divider, {
                // marginBottom:10
            }]} /> */}
      {/* 🔹 TAB BUTTONS */}
      <View style={{
        paddingLeft: 20, paddingRight: 20
      }}>


        {/* 🔹 CARD */}
        <View style={styles.card}>
          <Text style={styles.date}>TODAY — MON, 9 MAR 2026</Text>

          <View style={styles.checkRow}>
            {/* CHECK-IN */}
            <View style={styles.checkInBox}>
              <View style={{
                flexDirection: "row",
              }}>
                <Image
                  source={require('../images/in.png')} // your icon only
                  style={{
                    width: 18, height: 18,
                    marginTop: 1
                  }}

                />
                <Text style={styles.checkLabel}> CHECK-IN</Text></View>


              <Text style={styles.checkValue}>—</Text>
            </View>

            {/* CHECK-OUT */}
            <View style={styles.checkOutBox}>
              <View style={{
                flexDirection: "row",
              }}>
                <Image
                  source={require('../images/out.png')} // your icon only
                  style={{
                    width: 18, height: 18, marginTop: 1
                  }}

                />
                <Text style={styles.checkLabel}> CHECK-OUT</Text></View>
              <Text style={styles.checkValue}>—</Text>
            </View>
          </View>
        </View>

        {/* 🔹 ACTION CARD 1 */}
        <View style={styles.disabledCard}>
          <View style={styles.iconBox}>
            <Image
              source={require('../images/Icon-3.png')} // your icon only
              style={{
                width: 18, height: 18,
              }}
              tintColor={Colors.blue}

            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.disabledTitle}>Ready to Visit</Text>
            <Text style={styles.disabledSub}>
              Start your site inspection
            </Text>
          </View>

        </View>

        {/* 🔹 ACTION CARD 2 */}
        <View style={styles.disabledCard}>
          <View style={styles.iconBox}>
            <Image
              source={require('../images/book.png')} // your icon only
              style={{
                width: 18, height: 18,
              }}
              tintColor={Colors.blue}

            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.disabledTitle}>Create a Training</Text>
            <Text style={styles.disabledSub}>
              Start your site Training
            </Text>
          </View>

        
        </View>

        <View style={styles.card}>
          <Text style={styles.date}>March 9, 2026 — Detail</Text>

          <View style={styles.checkRow}>
            {/* CHECK-IN */}
            <View style={{
              //          width: '48%',
              // backgroundColor: '#E8F5E9',
              // padding: 16,
              // borderRadius: 12,
              flexDirection: "row",

            }}>
              <View style={{
              }}>
                <View style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: '#E8F5E9',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                }}>
                  <Image
                    source={require('../images/in.png')} // your icon only
                    style={{
                      width: 18, height: 18,
                    }}

                  />
                </View>


              </View>

              <View>


                <Text style={styles.checkLabel}>CHECK-IN</Text>

                <Text style={styles.checkValue}>09:00 AM</Text>
              </View>
            </View>


          </View>
        </View>
      </View>

    </SafeAreaView>
  );
};

export default SiteManagement;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    // padding: 16,
  },
  header: {
    // flexDirection: 'row',

    padding: 16,
    // alignItems: 'center',
    backgroundColor: Colors.white,


  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },

  assignBadge: {
    borderWidth: 1,
    borderColor: '#60A5FA',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  assignText: {
    color: '#2563EB',
    fontWeight: '500',
    fontSize: 12
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },

  locationBadge: {
    borderWidth: 1,
    borderColor: '#60A5FA',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  locationText: {
    color: '#2563EB',
    fontWeight: '600',
  },

  /* 🔹 TABS */
  tabRow: {
    flexDirection: 'row',
    marginTop: 16,
  },

  tabBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    marginRight: 10,
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center"
  },

  activeTab: {
    backgroundColor: '#0F1E4B',
  },

  tabText: {
    color: '#6B7280',
    fontWeight: '400',
  },

  activeTabText: {
    color: Colors.white,
  },

  disabledTab: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center"
  },

  disabledText: {
    color: '#9CA3AF',
    fontWeight: '400',
  },

  /* 🔹 FACE BUTTON */
  faceBtn: {
    marginTop: 16,
    backgroundColor: "#C62828",
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center",

    elevation: 3,
  },

  faceText: {
    color: '#fff',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    // marginVertical: 10,
  },
  /* 🔹 CARD */
  card: {
    marginTop: 20,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,

    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  date: {
    color: '#6B7280',
    fontWeight: '600',
    fontSize: 12,
    marginBottom: 12,
  },

  checkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  checkInBox: {
    width: '48%',
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
  },

  checkOutBox: {
    width: '48%',
    backgroundColor: '#FDECEC',
    padding: 16,
    borderRadius: 12,
  },

  checkLabel: {
    color: Colors.grey,
    fontWeight: '400',
    fontSize: 12
  },

  checkLabelRed: {
    color: '#D32F2F',
    fontWeight: '600',
    fontSize: 12
  },

  checkValue: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: '700',
  },

  /* 🔹 DISABLED CARDS */
  disabledCard: {
    marginTop: 16,
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',

    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#E3F2FD",
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  disabledTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#9CA3AF',
  },

  disabledSub: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 4,
  },

  lock: {
    fontSize: 18,
    color: '#9CA3AF',
  },
});