import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Platform,
  Image
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const ApplyLeave = () => {
  const navigation = useNavigation();

  const [leaveType, setLeaveType] = useState('');
  const [reason, setReason] = useState('');

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [showFrom, setShowFrom] = useState(false);
  const [showTo, setShowTo] = useState(false);

  // 📅 FORMAT DATE
  const formatDate = (date) => {
    if (!date) return '';
    return date.toDateString();
  };

  // 📅 DAYS CALC
  const getDays = () => {
    if (!fromDate || !toDate) return 0;
    const diff =
      (toDate.getTime() - fromDate.getTime()) / (1000 * 3600 * 24);
    return diff + 1;
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* 🔹 HEADER */}
      {/* <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{ fontSize: 20 }}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Apply Leave</Text>
      </View> */}
      <View style={styles.header}>
        {/* <TouchableOpacity style={styles.backBtn}>
                      <Text style={{ fontSize: 18 }}>←</Text>
                    </TouchableOpacity> */}
        <TouchableOpacity
          // style={styles.back}
          style={{
            // padding:5
          }}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Image
            source={require('../images/back.png')} // your icon only
            style={{
              width: 25, height: 25, marginTop: 5,
            }}

          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => {
          navigation.goBack();
        }}>
          <Text style={styles.title}>Apply Leave</Text>

        </TouchableOpacity>


      </View>

      <View style={styles.divider} />

      {/* 🔹 LEAVE TYPE */}

      <View style={{
        flexDirection: "row"
      }}>
        <Text style={styles.label}>LEAVE TYPE</Text>
        <Text style={{
          marginTop: 8,
          //   marginBottom: 10,
          fontSize: 14,
          fontWeight: '600',
          color: "#ff0000",
        }}> *</Text>
      </View>
      <TouchableOpacity style={styles.input}>
        <Text style={{ color: '#777' }}>
          {leaveType || 'Leave Type'}
        </Text>
      </TouchableOpacity>

      {/* 🔹 DATES */}
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          {/* <Text style={styles.label}>From Date *</Text>
           */}
          <View style={{
            flexDirection: "row"
          }}>
            <Text style={styles.label}>From Date</Text>
            <Text style={{
              marginTop: 8,
              //   marginBottom: 10,
              fontSize: 14,
              fontWeight: '600',
              color: "#ff0000",
            }}> *</Text>
          </View>
          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowFrom(true)}
          >
            <Text>{formatDate(fromDate)}</Text>
          </TouchableOpacity>
        </View>

        <View style={{ width: 10 }} />

        <View style={{ flex: 1 }}>
          <View style={{
            flexDirection: "row"
          }}>
            <Text style={styles.label}>To Date</Text>
            <Text style={{
              marginTop: 8,
              //   marginBottom: 10,
              fontSize: 14,
              fontWeight: '600',
              color: "#ff0000",
            }}> *</Text>
          </View>
          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowTo(true)}
          >
            <Text>{formatDate(toDate)}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 🔹 NUMBER OF DAYS */}
      <View style={styles.daysBox}>
        <Text style={styles.daysText}>Number of Days</Text>
        <Text style={styles.daysValue}>{getDays()}</Text>
      </View>

      {/* 🔹 REASON */}
      <View style={{
        flexDirection: "row"
      }}>
        <Text style={styles.label}>REASON</Text>
        <Text style={{
          marginTop: 8,
          //   marginBottom: 10,
          fontSize: 14,
          fontWeight: '600',
          color: "#ff0000",
        }}> *</Text>
      </View>
      <TextInput
        style={styles.textArea}
        placeholder="Brief reason for leave..."
        multiline
        value={reason}
        onChangeText={setReason}
      />

      {/* 🔹 BUTTON */}
      <TouchableOpacity style={styles.button}
        onPress={() => navigation.navigate('LeaveSuccess')}
      >
        <Text style={styles.buttonText}>Submit Request</Text>
      </TouchableOpacity>

      {/* 🔹 DATE PICKERS */}
      {showFrom && (
        <DateTimePicker
          value={fromDate || new Date()}
          mode="date"
          display="default"
          onChange={(e, selectedDate) => {
            setShowFrom(false);
            if (selectedDate) setFromDate(selectedDate);
          }}
        />
      )}

      {showTo && (
        <DateTimePicker
          value={toDate || new Date()}
          mode="date"
          display="default"
          onChange={(e, selectedDate) => {
            setShowTo(false);
            if (selectedDate) setToDate(selectedDate);
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default ApplyLeave;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
  },

  label: {
    fontSize: 12,
    color: '#777',
    marginTop: 12,
    marginBottom: 6,
    fontWeight: '600',
  },

  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#F9F9F9',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  daysBox: {
    marginTop: 16,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  daysText: {
    color: '#1565C0',
    fontWeight: '600',
    marginTop:5
    
  },

  daysValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1565C0',
  },

  textArea: {
    height: 100,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#F9F9F9',
    textAlignVertical: 'top',
  },

  button: {
    marginTop: 20,
    backgroundColor: Colors.primary, // disabled style
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.grey,
    opacity: 0.3,
  },

});