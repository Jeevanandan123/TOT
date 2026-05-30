import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';
import { useNavigation } from '@react-navigation/native';

const Attendance = () => {
    const navigation = useNavigation();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* 🔹 HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Attendance</Text>

         
        </View>
        <View style={styles.divider} />

        {/* 🔹 TODAY CARD */}
        <View style={[styles.card, {
          // marginTop:10,
          margin: 20,
          padding: 20
        }]}>
          <Text style={styles.dateText}>
            TODAY — MON, 9 MAR 2026
          </Text>

          <View style={styles.row}>
            {/* CHECK IN */}
            <View style={styles.checkInBox}>
              <View style={{
                flexDirection: "row"
              }}>
                <Image
                  source={require('../images/in.png')} // your icon only
                  style={{
                    width: 15, height: 15,
                  }}

                />
                <Text style={styles.label}>CHECK-IN</Text>
              </View>
              <Text style={styles.time}>09:05 AM</Text>
            </View>

            {/* CHECK OUT */}
            <View style={styles.checkOutBox}>
              <View style={{
                flexDirection: "row"
              }}>
                <Image
                  source={require('../images/out.png')} // your icon only
                  style={{
                    width: 15, height: 15,
                  }}

                />
                <Text style={styles.label}>CHECK-OUT</Text>
              </View>
              <Text style={styles.time}>12:36 PM</Text>
            </View>
          </View>

          {/* LOCATION */}
          <View style={{ flexDirection: "row", marginTop: 10 }}>
            <Image
              source={require('../images/Icon-3.png')} // your icon only
              style={{
                width: 15, height: 15,
                marginTop: 10, marginRight: 10

              }}

            />
            <Text style={styles.location}>Koramangala, Bengaluru</Text>
          </View>
          {/* BUTTON */}
          <TouchableOpacity 
          onPress={()=>{
            navigation.navigate('FaceCheckIn');
          }}
          style={styles.button}>
            <Image
              source={require('../images/Icon-6.png')} // your icon only
              style={{
                width: 23, height: 23, margin: 5,
              }}

            />
            <Text style={styles.buttonText}>Face Check-In</Text>
          </TouchableOpacity>
        </View>

        {/* 🔹 CALENDAR CARD */}
        <View style={{
          backgroundColor: Colors.white,
          // margin: 16,
          // padding: 16,
          marginLeft: 20,
          marginRight: 20,
          borderRadius: 5,
        }}>
          <Calendar
            hideExtraDays
            theme={{
              textDayFontFamily: Fonts.roboto.regular,
              textMonthFontFamily: Fonts.roboto.bold,
              textDayHeaderFontFamily: Fonts.roboto.medium,
              todayTextColor: Colors.primary,
            }}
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
          />

          {/* LEGEND */}
          <View style={styles.legendRow}>
            <Text style={styles.legend}><Text style={{ color: Colors.success }}>●</Text> Present</Text>
            <Text style={styles.legend}><Text style={{ color: 'red' }}>●</Text> Absent</Text>
            {/* <Text style={styles.legend}><Text style={{ color: Colors.orange }}>●</Text> Half Day</Text> */}
            <Text style={styles.legend}><Text style={{ color: 'purple' }}>●</Text> Leave</Text>
          </View>
        </View>

        {/* 🔹 DETAIL */}
        <View style={[styles.card, {
          margin: 20,
          padding: 10
        }]}>
          <Text style={styles.detailTitle}>
            MARCH 9, 2026 — DETAIL
          </Text>

          <View style={styles.detailRow}>
            <View style={styles.iconBox}>
              {/* 👉 replace with your icon */}
              <Image
                source={require('../images/in.png')} // your icon only
                style={{
                  width: 15, height: 15,
                }}

              />
            </View>

            <View>
              <Text style={{
                color: '#888',
                fontSize: 12,
                fontWeight: "500"
              }}>Check-In</Text>
              <Text style={styles.time}>09:05 AM</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Attendance;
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
    marginTop: 10
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.black,
  },

  gpsBox: {
    flexDirection:"row",
    borderWidth: 1,
    borderColor: Colors.lightBlue,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor:'#E3F2FD'
  },

  gpsText: {
    color: Colors.lightBlue,
    fontWeight: '600',
  },
divider: {
    height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
  },
  card: {
    backgroundColor: Colors.white,
    // margin: 16,
    // padding: 16,
    paddingLeft: 20, paddingRight: 20,
    borderRadius: 16,
  },

  dateText: {
    color: '#888',
    marginBottom: 12,
    fontWeight: '600',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  checkInBox: {
    backgroundColor: '#E6F4EA',
    flex: 1,
    marginRight: 8,
    padding: 12,
    borderRadius: 12,
  },

  checkOutBox: {
    backgroundColor: '#FDECEC',
    flex: 1,
    marginLeft: 8,
    padding: 12,
    borderRadius: 12,
  },

  label: {
    color: '#888',
    fontSize: 12,
    fontWeight: "500"
    , marginLeft: 5
  },

  time: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },

  location: {
    marginTop: 8,
    color: '#666',
    fontSize: 14,
    fontWeight: '400',
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    backgroundColor: Colors.primary,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 16,
    marginLeft: 5, marginRight: 5
  },

  legendRow: {
    flexDirection: 'row',
    // justifyContent: 'space-around',
    margin: 10,
  },

  legend: {
    fontSize: 14,
    color: Colors.grey, marginLeft: 5, marginRight: 5,
    fontWeight: '500'
  },

  detailTitle: {
    fontWeight: '400',
    marginBottom: 12,
    color: Colors.grey,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    backgroundColor: '#E6F4EA',
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
  },
});