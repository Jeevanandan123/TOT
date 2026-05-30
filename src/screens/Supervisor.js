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

import { Calendar } from 'react-native-calendars';
import { ScrollView } from 'react-native-gesture-handler';

const Supervisor = () => {
    const navigation = useNavigation();
const [selectedDate, setSelectedDate] = useState('2026-03-09');

  const markedDates = {
    '2026-03-02': { marked: true, dotColor: 'green' },
    '2026-03-03': { marked: true, dotColor: 'green' },
    '2026-03-04': { marked: true, dotColor: 'green' },
    '2026-03-05': { marked: true, dotColor: 'green' },
    '2026-03-06': { marked: true, dotColor: 'green' },
    '2026-03-09': {
      selected: true,
      selectedColor: '#2E7D32',
    },
  };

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
<ScrollView>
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
                        <Text style={styles.headerTitle}> Attendance</Text>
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
                        // onPress={() =>
                        //     navigation.navigate('SiteRequire')
                        // }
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
                            My Attendance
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

                <View style={styles.stepBox}>
        <View style={styles.stepItem}>
          <View style={styles.activeCircle}>
            <Text style={styles.stepNum}>1</Text>
          </View>
          <Text style={styles.stepText}>Supervisor Check-In</Text>
        </View>

        <View style={styles.line} />

        <View style={styles.stepItem}>
          <View style={styles.inactiveCircle}>
            <Text style={styles.stepNum}>2</Text>
          </View>
          <Text style={styles.stepText}>Team Attendance</Text>
        </View>

        <View style={styles.line} />

        <View style={styles.stepItem}>
          <View style={styles.inactiveCircle}>
            <Text style={styles.stepNum}>3</Text>
          </View>
          <Text style={styles.stepText}>Supervisor Check-Out</Text>
        </View>
      </View>

                {/* 🔹 FACE CHECK-IN BUTTON */}
                <TouchableOpacity
                   
     onPress={() => navigation.navigate('FaceCheckIn')}
                    style={styles.faceBtn}>
                    <Image
                        source={require('../images/Icon-6.png')} // your icon only
                        style={{
                            width: 18, height: 18, margin: 5,
                        }}

                    />
                    <Text style={styles.faceText}>
                        Face Check-In (Geo-fence Required)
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
            <View style={styles.calendarCard}>
       

        <Calendar
          current={'2026-04-01'}
        //   markedDates={markedDates}
            markedDates={{
                        '2026-04-02': { selected: true, selectedColor: Colors.success },
                        '2026-04-03': { selected: true, selectedColor: "red" },
                        '2026-04-04': { selected: true, selectedColor: Colors.success },
                        '2026-04-06': { selected: true, selectedColor: Colors.success },
                        '2026-04-05': { selected: true, selectedColor: "purple" },
                        '2026-04-12': { selected: true, selectedColor: "purple" },
                        '2026-04-19': { selected: true, selectedColor:  "purple" },
                        '2026-04-26': { selected: true, selectedColor:  "purple" },
                        // '2026-03-06': { selected: true, selectedColor: Colors.success },
                        // '2026-04-09': {
                        //   selected: true,
                        //   selectedColor: Colors.success,
                        // },
                      }}
          onDayPress={(day) => setSelectedDate(day.dateString)}
          theme={{
            todayTextColor: '#2E7D32',
            arrowColor: '#000',
            textDayFontWeight: '600',
          }}
        />

        {/* LEGEND */}
        <View style={styles.legendRow}>
          <View style={[styles.legendItem,{
            marginLeft:20
          }]}>
            <View style={[styles.dot, { backgroundColor: 'green' }]} />
            <Text>Present</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: 'red' }]} />
            <Text>Absent</Text>
          </View>

          {/* <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: 'orange' }]} />
            <Text>Half Day</Text>
          </View> */}

          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: 'purple' }]} />
            <Text>Leave</Text>
          </View>
        </View>
      </View>
            </View>
</ScrollView>
        </SafeAreaView>
    );
};

export default Supervisor;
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
        fontWeight: '600',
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
        fontWeight: '600',
    },
 stepBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    justifyContent: 'space-between',
    backgroundColor: '#F3F4F6',
    padding: 10,
    borderRadius: 12,
  },

  stepItem: {
    alignItems: 'center',
    width: 90,
  },

  activeCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1976D2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  inactiveCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },

  stepNum: {
    color: '#fff',
  },

  stepText: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4,
    color: '#666',
  },

  line: {
    height: 3,
    flex: 1,
    backgroundColor: '#ccc',
  },
    /* 🔹 FACE BUTTON */
    faceBtn: {
        marginTop: 16,
        backgroundColor: '#0F1E4B',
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
        // height:'68',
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
        backgroundColor: '#E5E7EB',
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
     calendarCard: {
    marginTop: 20,
    marginBottom:20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
  },

  monthHeader: {
    alignItems: 'center',
    marginBottom: 10,
  },

  month: {
    fontWeight: '700',
    fontSize: 16,
    textDecorationLine: 'underline',
  },

  legendRow: {
    flexDirection: 'row',
    // justifyContent: 'space-around',
    marginTop: 10,
    gap:20
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
   dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 5,
  },
});