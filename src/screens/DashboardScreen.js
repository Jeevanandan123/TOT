
import React, { useState, useEffect } from 'react';

import { Image, View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import HomeScreen from './HomeScreen';
import Attendance from './Attendance';
import LeaveScreen from './LeaveScreen';
import SettingsScreen from './SettingsScreen';
import ChangePassword from './ChangePassword';
import ForgotPassword from './ForgotPassword';
import ProfileScreen from './ProfileScreen';
import PaySlip from './PaySlip';
import PaySlipDetails from './PaySlipDetails';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';
import FaceCheckIn from './FaceCheckIn';
import Support from './Support'
import SuccessScreen from './SuccessScreen';
import ApplyLeave from './ApplyLeave';
import LeaveSuccess from './LeaveSuccess';
import MoreDetails from './MoreDetails';

import SitesTasks from './SitesTasks';
import TodayTasks from './TodayTasks';
import DeepClean from './DeepClean';
import DeepCleanSuccess from './DeepCleanSuccess';
import MySites from './MySites'
import SiteVisit from './SiteVisit'
import SiteManagement from './SiteManagement'
import TeamAttendance from './TeamAttendance'
import SiteRequire from './SiteRequire'
import SiteSuccess from './SiteSuccess'
import TrainSuccess from './TrainSuccess'
import Privacy from './Privacy'
import Terms from './Terms'
import Notification from './Notification'
import SiteStock from './SiteStock'
import EntryStock from './EntryStock.js'
import StockSuccess from './StockSuccess.js'
import TrainingDetails from './TrainingDetails'
import ChangeSuccess from './ChangeSuccess'

import Supervisor from './Supervisor.js'
import { useNavigation } from '@react-navigation/native';
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();








// Payslip Stack Navigator
const PayslipStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="PayslipList" component={PaySlip} />
    <Stack.Screen name="PaySlipDetails" component={PaySlipDetails} />
  </Stack.Navigator>
);

const MoreStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MoreDetails" component={MoreDetails} />
    <Stack.Screen name="More" component={Support} />
    <Stack.Screen name="Success" component={SuccessScreen} />


    {/* sites */}
    <Stack.Screen name="SitesTasks" component={SitesTasks} />
    <Stack.Screen name="TodayTasks" component={TodayTasks} />
    <Stack.Screen name="DeepClean" component={DeepClean} />
    <Stack.Screen name="DeepCleanSuccess" component={DeepCleanSuccess} />


    {/* Leave */}
    <Stack.Screen name="LeaveMain" component={LeaveScreen} />
    <Stack.Screen name="ApplyLeave" component={ApplyLeave} />
    <Stack.Screen name="LeaveSuccess" component={LeaveSuccess} />

    {/* PaySlip */}
    <Stack.Screen name="PayslipList" component={PaySlip} />
    <Stack.Screen name="PaySlipDetails" component={PaySlipDetails} />

    {/* SiteStock */}
    <Stack.Screen name="SiteStock" component={SiteStock} />
    <Stack.Screen name="EntryStock" component={EntryStock} />
    <Stack.Screen name="StockSuccess" component={StockSuccess} />
  </Stack.Navigator>




);


const SitesTasksStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MySites" component={MySites} />
    <Stack.Screen name="SiteVisit" component={SiteVisit} />
    <Stack.Screen name="SiteManagement" component={SiteManagement} />
    <Stack.Screen name="SiteRequire" component={SiteRequire} />
    <Stack.Screen name="SiteSuccess" component={SiteSuccess} />
    <Stack.Screen name="TrainSuccess" component={TrainSuccess} />
    <Stack.Screen name="TeamAttendance" component={TeamAttendance} />
    <Stack.Screen name="TrainingDetails" component={TrainingDetails} />


    {/* <Stack.Screen name="TodayTasks" component={TodayTasks} />
    <Stack.Screen name="DeepClean" component={DeepClean} />
    <Stack.Screen name="DeepCleanSuccess" component={DeepCleanSuccess} /> */}

  </Stack.Navigator>
);

const Tasks = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>

    {/* <Stack.Screen name="SitesTasks" component={SitesTasks} /> */}
    <Stack.Screen name="TodayTasks" component={TodayTasks} />
    <Stack.Screen name="DeepClean" component={DeepClean} />
    <Stack.Screen name="DeepCleanSuccess" component={DeepCleanSuccess} />

  </Stack.Navigator>
);


// Profile Stack Navigator
const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ProfileMain" component={ProfileScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
    <Stack.Screen name="ChangePassword" component={ChangePassword} />
       <Stack.Screen name="ChangeSuccess" component={ChangeSuccess} />

    <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
    <Stack.Screen name="Privacy" component={Privacy} />
    <Stack.Screen name="Terms" component={Terms} />


  </Stack.Navigator>
);

const LeaveStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="LeaveMain" component={LeaveScreen} />
    <Stack.Screen name="ApplyLeave" component={ApplyLeave} />
    <Stack.Screen name="LeaveSuccess" component={LeaveSuccess} />
  </Stack.Navigator>
);
// const AttendanceStack = () => (
//   <Stack.Navigator screenOptions={{ headerShown: false }}>

//     {/* <Stack.Screen name="Attendance" component={Attendance} /> */}

//     <Stack.Screen name="Supervisor" component={Supervisor} />
//     <Stack.Screen name="FaceCheckIn" component={FaceCheckIn} />

//     <Stack.Screen name="TeamAttendance" component={TeamAttendance} />


//   </Stack.Navigator>
// );

const AttendanceStack = ({ empId }) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>

    {(empId === 'WXXM001' || empId === 'WXXM002') ? (
      <>
        <Stack.Screen name="Attendance" component={Attendance} />
        <Stack.Screen name="FaceCheckIn" component={FaceCheckIn} />

      </>
    ) : (
      <>
        {/* <Stack.Screen name="Attendance" component={Attendance} /> */}
        <Stack.Screen name="Supervisor" component={Supervisor} />
        <Stack.Screen name="FaceCheckIn" component={FaceCheckIn} />
        <Stack.Screen name="TeamAttendance" component={TeamAttendance} />

      </>
    )}

  </Stack.Navigator>
);

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeScreen" component={HomeScreen} />
    <Stack.Screen name="FaceCheckIn" component={FaceCheckIn} />
    <Stack.Screen name="Notification" component={Notification} />
    <Stack.Screen name="SiteStock" component={SiteStock} />
    <Stack.Screen name="EntryStock" component={EntryStock} />
    <Stack.Screen name="StockSuccess" component={StockSuccess} />

    {/* Leave */}
    <Stack.Screen name="LeaveMain" component={LeaveScreen} />
    <Stack.Screen name="ApplyLeave" component={ApplyLeave} />
    <Stack.Screen name="LeaveSuccess" component={LeaveSuccess} />

    {/* Payslip */}
    <Stack.Screen name="PayslipList" component={PaySlip} />
    <Stack.Screen name="PaySlipDetails" component={PaySlipDetails} />

     {/* sites */}
    <Stack.Screen name="SitesTasks" component={SitesTasks} />
    <Stack.Screen name="TodayTasks" component={TodayTasks} />
    <Stack.Screen name="DeepClean" component={DeepClean} />
    <Stack.Screen name="DeepCleanSuccess" component={DeepCleanSuccess} />


      <Stack.Screen name="MySites" component={MySites} />
    <Stack.Screen name="SiteVisit" component={SiteVisit} />
    <Stack.Screen name="SiteManagement" component={SiteManagement} />
    <Stack.Screen name="SiteRequire" component={SiteRequire} />
    <Stack.Screen name="SiteSuccess" component={SiteSuccess} />
    <Stack.Screen name="TrainSuccess" component={TrainSuccess} />
    <Stack.Screen name="TeamAttendance" component={TeamAttendance} />

    

  </Stack.Navigator>
);

const DashboardScreen = () => {

  const [empId, setEmpId] = useState(null);
  const navigation = useNavigation();
  const [showMoreSheet, setShowMoreSheet] = useState(false);

  useEffect(() => {
    const loadempId = async () => {
      const empId = await AsyncStorage.getItem('@empId');
      setEmpId(empId);
      console.log('empId--->:', empId);
    };
    loadempId();
  }, []);

  const renderItem = (label, icon, route) => (
    <TouchableOpacity
      style={styles.itemRow}
      onPress={() => {
        setShowMoreSheet(false);
        navigation.navigate(route);
      }}
    >
      <View style={styles.iconBox}>
        <Image source={icon} style={{ width: 22, height: 22 }} />
      </View>

      <Text style={styles.itemText}>{label}</Text>

      <Text style={{ marginLeft: 'auto' }}>›</Text>
    </TouchableOpacity>
  );

  return (

    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,

          // 🔥 ICON USING IMAGE
          tabBarIcon: ({ focused }) => {
            let icon;

            if (route.name === 'Home') {
              icon = require('../images/home1.png');
            } else if (route.name === 'Attendance') {
              icon = require('../images/leave.png');
            } else if (route.name === 'Leave') {
              icon = require('../images/attendence.png');
            } else if (route.name === 'Profile') {
              icon = require('../images/profile.png');
            } else if (route.name === 'Payslip') {
              icon = require('../images/payslip.png');
            } else if (route.name === 'More') {
              icon = require('../images/more.png');
            }
            else if (route.name === 'Sites') {
              icon = require('../images/Icon-3.png');
            }
            else if (route.name === 'Tasks') {
              icon = require('../images/task.png');
            }

            return (
              <View style={{ alignItems: 'center', justifyContent: 'center' }}>

                {/* 🔵 DOT */}
                {focused && (
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: Colors.lightBlue,
                      marginBottom: 4,
                    }}
                  />
                )}

                {/* 🔥 ICON */}
                <Image
                  source={icon}
                  resizeMode="contain"
                  style={{
                    width: 25,
                    height: 25,
                    tintColor: focused ? Colors.lightBlue : Colors.grey,
                  }}
                />
              </View>
            );
            // return (
            //   <Image
            //     source={icon}
            //     resizeMode="contain"
            //     style={{
            //       width: 25,
            //       height: 25,
            //       tintColor: focused ? Colors.lightBlue : Colors.grey,
            //     }}
            //   />
            // );
          },

          // 🎨 COLORS
          tabBarActiveTintColor: Colors.lightBlue,
          tabBarInactiveTintColor: Colors.grey,

          // 🧱 TAB BAR STYLE (MATCH SCREENSHOT)
          tabBarStyle: {
            backgroundColor: Colors.white,
            borderTopWidth: 1,
            borderTopColor: Colors.grey,
            height: 80,
            paddingBottom: 8,
            paddingTop: 6,
          },

          // 🔤 LABEL STYLE
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "700",
            fontFamily: Fonts.rubikSemiBold,
            marginTop: 2,
          },

          // 📏 ITEM SPACING
          tabBarItemStyle: {
            // paddingVertical: 4,
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} />

        {/* <Tab.Screen
          name="Attendance"
          component={AttendanceStack }
        /> */}
        <Tab.Screen
          name="Attendance"
          children={() => <AttendanceStack empId={empId} />}
        />
        {empId === 'WXXM003' && (
          <Tab.Screen
            name="Tasks"
            component={Tasks}
          />
        )}
        {empId === 'WXXM001' && (
          <Tab.Screen
            name="Leave"
            component={LeaveStack}
          />
        )}


        {empId === 'WXXM002' && (
          <Tab.Screen
            name="Sites"
            component={SitesTasksStack}

          />
        )}


        <Tab.Screen
          name="Profile"
          component={ProfileStack}
        />
        {empId === 'WXXM001' && (
          <Tab.Screen
            name="Payslip"
            component={PayslipStack}
          />
        )}
        {(empId === 'WXXM002' || empId === 'WXXM003') && (
          <Tab.Screen
            name="More"
            component={MoreStack}
          />
        )}


        {/* <Tab.Screen
  name="More"
  component={View} // dummy screen
  listeners={{
    tabPress: (e) => {
      e.preventDefault(); // ❗ stop navigation
      setShowMoreSheet(true); // open modal
    },
  }}
/> */}
      </Tab.Navigator>
      {showMoreSheet && (
        <View style={styles.sheetWrapper}>

          {/* OVERLAY */}
          <TouchableOpacity
            style={styles.overlay}
            activeOpacity={1}
            onPress={() => setShowMoreSheet(false)}
          />

          {/* SHEET */}
          <View style={styles.sheet}>

            <View style={styles.dragHandle} />

            {/* HEADER */}
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>More</Text>

              <TouchableOpacity onPress={() => setShowMoreSheet(false)}>
                <Text style={{ fontSize: 18 }}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* ITEMS */}
            {renderItem('Leave', require('../images/leave.png'), 'Leave')}
            {renderItem('Payslip', require('../images/payslip.png'), 'Payslip')}
            {renderItem('Tasks', require('../images/back.png'), 'Tasks')}
            {renderItem('Support', require('../images/notes.png'), 'More')}

          </View>
        </View>
      )}

    </>
  );

};


export default DashboardScreen;

const styles = StyleSheet.create({

  sheetWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 16,
    paddingBottom: 30,
  },

  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    alignSelf: 'center',
    borderRadius: 2,
    marginBottom: 10,
  },

  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
  },

  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },

  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  itemText: {
    fontSize: 16,
    fontWeight: '500',
  },
});