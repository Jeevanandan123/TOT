import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';


import { Colors } from '../assets/colors';

const MoreDetails = () => {
  // const [empId, setempId] = useState(null);
  const [empId, setEmpId] = useState(null);

  const navigation = useNavigation();
  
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

        if (route === 'Leave') {
          // navigation.navigate('Leave', {
          //   screen: 'LeaveMain',
          // });
          navigation.navigate('LeaveMain'); // ✅ correct
           

        } else if (route === 'Payslip') {
          // navigation.navigate('Payslip', {
          //   screen: 'PayslipList',
          // });
          navigation.navigate('PayslipList'); // ✅ correct


        } else if (route === 'Tasks') {
          navigation.navigate('SitesTasks'); // if separate tab
        }

        else if (route === 'Support') {
          navigation.navigate('More'); // ✅ correct
        }

         else if (route === 'Inventory') {
          navigation.navigate('SiteStock'); // ✅ correct
        }
      }}
    >
      <View style={styles.iconBox}>
        <Image source={icon} style={{ width: 22, height: 22 }}
        
        tintColor={route == 'Inventory' ? Colors.grey:null}
        />
      </View>

      <Text style={styles.itemText}>{label}</Text>

      {/* <Text style={{ marginLeft: 'auto' }}>›</Text> */}
        <Image
          source={require('../images/forward.png')} // your icon only
          style={{
            width: 25, height: 25,
            marginLeft: 'auto'
          }}

        />
    </TouchableOpacity>
  );


  return (
    <SafeAreaView style={styles.container}>


      {/* OVERLAY */}
      <TouchableOpacity
        activeOpacity={1}
      />

      {/* SHEET */}
      <View style={styles.sheet}>

        <View style={styles.dragHandle} />

        {/* HEADER */}
        <View style={styles.sheetHeader}>
          <Text style={styles.sheetTitle}>More</Text>

          <TouchableOpacity onPress={() => {
            navigation.goBack();
          }}
          >
            {/* <Text style={{ fontSize: 18 }}>✕</Text> */}

            <Image
              source={require('../images/Button.png')} // your icon only
              style={{
                width: 40, height: 40, 
              }}

            />
          </TouchableOpacity>
        </View>
        <View style={styles.divider} />


        {/* ITEMS */}
        {renderItem('Leave', require('../images/attendence.png'), 'Leave')}
        {renderItem('Payslip', require('../images/payslip.png'), 'Payslip')}

{
  empId != 'WXXM003' && (
    <>
      {renderItem('Tasks', require('../images/task.png'), 'Tasks')}
     
    </>
  )
}

     
{
  empId  === 'WXXM003' &&(
    <>
        {renderItem('Inventory', require('../images/ruby.png'), 'Inventory')}
        </>
  )
}

         {renderItem('Support', require('../images/support.png'), 'Support')}



      </View>
    </SafeAreaView>
  )

};

export default MoreDetails;
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },




  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 16,
  },

  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    alignSelf: 'center',
    borderRadius: 2,
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.grey,
    opacity: 0.3,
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