import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  Modal,
  TextInput
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LinearGradient from 'react-native-linear-gradient';
const DATA = [
  { id: '1', name: 'Mohan Lal', emp: 'EMP001', gender: 'Male', dept: 'Housekeeping', status: 'Absent', checkedOut: false },
  { id: '2', name: 'Sita Devi', emp: 'EMP002', gender: 'Female', dept: 'Housekeeping', status: 'Absent', checkedOut: false },
  { id: '3', name: 'Ram Kumar', emp: 'EMP003', gender: 'Male', dept: 'Security', status: 'Absent', checkedOut: false },
  { id: '4', name: 'Priya Singh', emp: 'EMP004', gender: 'Female', dept: 'Housekeeping', status: 'Absent', checkedOut: false },
  { id: '5', name: 'Mohan Lal', emp: 'EMP005', gender: 'Male', dept: 'Housekeeping', status: 'Absent', checkedOut: false },
  { id: '6', name: 'Sita Devi', emp: 'EMP006', gender: 'Female', dept: 'Housekeeping', status: 'Absent', checkedOut: false },
  { id: '7', name: 'Ram Kumar', emp: 'EMP007', gender: 'Male', dept: 'Security', status: 'Absent', checkedOut: false },
  { id: '8', name: 'Priya Singh', emp: 'EMP008', gender: 'Female', dept: 'Housekeeping', status: 'Absent', checkedOut: false },
];

const TeamAttendance = () => {
  const [activeTab, setActiveTab] = useState('visit');
  const navigation = useNavigation();
  const [showConfirm, setShowConfirm] = useState(false);
  const [isCheckedInAll, setIsCheckedInAll] = useState(false);
  const [isSupervisorIn, setIsSupervisorIn] = useState(false);
  const [listData, setListData] = useState(DATA);
  const [showReplaceModal, setShowReplaceModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);




  const [empId, setempId] = useState(null);
  

  useEffect(() => {
    const loadempId = async () => {
      const empId = await AsyncStorage.getItem('@empId');
      setempId(empId);
      console.log('empId--->:', empId);
    };
    loadempId();
  }, []);


  const [form, setForm] = useState({
    empId: '',
    name: '',
    designation: '',
  });




  const renderItem = ({ item }) => {
    const initials = item.name.split(' ').map(n => n[0]).join('');


    return (
      <View style={[
        styles.card,
        {
          borderLeftColor: item.status != 'Absent' ? Colors.pink : "#43A047",
        },
      ]}>

        {/* TOP */}
        <View style={styles.topRow}>

          {/* AVATAR */}
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>

          {/* INFO */}
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>

            <View style={styles.metaRow}>
              <Text style={styles.emp}>{item.emp}</Text>

              <Text style={[
                styles.gender,
                item.gender === 'Male' ? styles.male : styles.female
              ]}>
                {item.gender}
              </Text>

              <Text style={styles.dept}>{item.dept}</Text>
            </View>
          </View>

          {/* STATUS */}
          {/* {item.status === 'Absent' ? (
            <View style={styles.absentBadge}>
              <Text style={styles.absentText}>Absent</Text>
            </View>
          ) : (
            <View style={{
              backgroundColor: '#E8F5E9',
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 20,
            }}>
              <Text style={{ color: '#2E7D32', fontWeight: '600' }}>Present</Text>
            </View>
          )} */}
          {item.status != 'Absent' ? (
            <View style={[styles.absentBadge, {
              marginTop: -10
            }]}>
              <Text style={{
                color: '#C62828',
                fontSize: 14,
                fontWeight: "600",
              }}>Absent</Text>
            </View>
          ) : item.checkedOut ? (
            <View style={{
              backgroundColor: '#E3F2FD',
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 20,
              marginTop: -10
            }}>
              <Text style={{ color: '#1565C0', fontWeight: '600' }}>
                Checked Out
              </Text>
            </View>
          ) : (
            <View style={{
              backgroundColor: '#E8F5E9',
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 20,
              marginTop: -10
            }}>
              <Text style={{ color: '#2E7D32', fontWeight: '600' }}>
                Present
              </Text>
            </View>
          )}
        </View>

        {/* ACTIONS */}
        {item.status === 'Absent' ? (
          <View style={styles.bottomRow}>

            <TouchableOpacity style={styles.checkInBtn}>
              <Image
                source={require('../images/in.png')} // your icon only
                style={{
                  width: 18, height: 18,

                }}
                tintColor={"#1B5E20"}

              />
              <Text style={styles.checkInText}> Check In</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.replaceBtn}
              onPress={() => {
                setSelectedUser(item);
                setShowReplaceModal(true);
              }}
            >
              <Image
                source={require('../images/replace.png')} // your icon only
                style={{
                  width: 18, height: 18,

                }}
                tintColor={"#E65100"}

              />
              <Text style={styles.replaceText}> Add Replacement</Text>
            </TouchableOpacity>


          </View>
        ) : (
          // <View style={{
          //   backgroundColor: '#FFEBEE',
          //   padding: 14,
          //   alignItems: 'center',
          //   borderBottomLeftRadius: 16,
          //   borderBottomRightRadius: 16,
          // }}>
          //   <Text style={{ color: '#C62828', fontWeight: '600' }}>Check Out</Text>
          // </View>


          <>

            <View style={styles.detailRow}>

              {/* CHECK IN */}

              <View style={{

              }}>
                <Text style={styles.detailLabel}>CHECK-IN</Text>

                <View style={[styles.row, {
                  backgroundColor: '#E8F5E9',
                  borderRadius: 10,
                  borderColor: "#C8E6C9",
                  borderWidth: 1,
                  padding: 10,
                  width: 110
                }]}>
                  <Image
                    source={require('../images/in.png')}
                    style={{ width: 16, height: 16, marginRight: 6 }}
                    tintColor="#2E7D32"
                  />
                  <Text style={styles.timeText}>09:00 AM</Text>
                </View>
              </View>

              {/* CHECK OUT */}
              <View style={{

              }}>
                <Text style={styles.detailLabel}>CHECK-OUT</Text>

                <View style={[styles.row, {
                  backgroundColor: '#FFEBEE',
                  borderColor: "#FFCDD2",
                  borderWidth: 1,
                  borderRadius: 10,
                  padding: 10,
                  width: 110
                }]}>
                  <Image
                    source={require('../images/out.png')}
                    style={{ width: 16, height: 16, marginRight: 6 }}
                    tintColor="#C62828"
                  />
                  <Text style={styles.timeText}>{"--:--"}</Text>
                </View>
              </View>


              {/* OT HOURS */}
              <View style={{

              }}>
                <Text style={styles.detailLabel}>OT HRS</Text>

                <View style={[styles.row, {
                  backgroundColor: "#F7F8FA",
                  borderColor: "#E8E8E8",
                  borderWidth: 1,
                  borderRadius: 10,
                  padding: 10,
                  width: 110
                }]}>
                  <Image
                    source={require('../images/waiting.png')}
                    style={{ width: 16, height: 16, marginRight: 6 }}
                  // tintColor="#2E7D32"
                  />
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '700',
                    color: "#1565C080",
                  }}>0</Text>
                </View>
              </View>

            </View>

            {
              !item.checkedOut ?
                <TouchableOpacity
                  onPress={() => {
                    const updated = listData.map(i =>
                      i.id === item.id ? { ...i, checkedOut: true } : i
                    );

                    setListData(updated);
                  }}
                  style={styles.checkoutBtn}>
                  <Image
                    source={require('../images/out.png')}
                    style={{ width: 18, height: 18, marginRight: 6 }}
                    tintColor="#C62828"
                  />
                  <Text style={styles.checkoutText}>Check Out</Text>
                </TouchableOpacity>
                :

                <TouchableOpacity

                  style={styles.done}>
                  <Image
                    source={require('../images/crt.png')}
                    style={{ width: 18, height: 18, marginRight: 6 }}
                    tintColor="#1565C0"
                  />
                  <Text style={styles.doneText}>Done</Text>
                </TouchableOpacity>


            }





          </>
        )}

      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      {/* <View style={styles.header}>
        <Text style={styles.title}>Attendance</Text>

        <View style={styles.location}>
          <Text style={styles.locationText}>📍 Infosys Campus</Text>
        </View>
      </View>

     
      <View style={styles.tabRow}>
        <View style={styles.inactiveTab}>
          <Text style={styles.inactiveText}>My Attendance</Text>
        </View>

        <View style={styles.activeTab}>
          <Text style={styles.activeText}>Team Attendance</Text>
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
              style={{}}
              onPress={() => {
                navigation.goBack();
              }}
            >
              <Image
                source={require('../images/back.png')} // your icon only
                style={{
                  width: 22, height: 22, marginRight: 10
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
            // //  navigation.navigate('SiteRequire')
            // { }
            // }
            style={[
              styles.tabBtn,
            ]}
          >
            <Image
              source={require('../images/Icon-6.png')} // your icon only
              style={{
                width: 18, height: 18, margin: 5,
              }}
              tintColor={Colors.grey}

            />
            <Text
              style={[
                styles.tabText,
                activeTab === 'visit',
              ]}
            >
              My Attendance
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              // navigation.navigate('TeamAttendance')
              {

              }
            }}
            style={styles.activeTab}
          >
            <Image
              source={require('../images/person.png')} // your icon only
              style={{
                width: 18, height: 18, margin: 5,

              }}
              tintColor={Colors.white}

            />
            <Text style={styles.disabledText}>
              Team Attendance
            </Text>
          </TouchableOpacity>




        </View>

        {
          empId === 'WXXM003' &&

          <View style={styles.stepBox}>
            <View style={styles.stepItem}>
              <View style={styles.activeCircle}>
                {/* <Text style={styles.stepNum}>1</Text> */}
                <Image
                  source={require('../images/crt.png')} // your icon only
                  style={{
                    width: 15, height: 15,

                  }}

                />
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

            <View style={styles.line1} />

            <View style={styles.stepItem}>
              <View style={styles.inactiveCircle1}>
                <Text style={styles.stepNum}>3</Text>
              </View>
              <Text style={styles.stepText}>Supervisor Check-Out</Text>
            </View>
          </View>
        }
      </View>
      {/* SUMMARY CARD */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryHeader}>
          <View>
            <Text style={styles.date}>Mon, 9 March 2026</Text>
            <Text style={styles.locationSub}>Infosys Campus — Block A</Text>
          </View>

          {!isCheckedInAll ? (

            <TouchableOpacity

              onPress={() => setShowConfirm(true)}
              style={styles.checkAllBtn}>
              <Image
                source={require('../images/in.png')} // your icon only
                style={{
                  width: 15, height: 15,

                }}
                tintColor={"#1B5E20"}

              />
              <Text style={styles.checkAllText}> Check In All</Text>
            </TouchableOpacity>
          ) : (

            (!isSupervisorIn ? (
              <TouchableOpacity
                onPress={() => {
                  // ✅ update all items
                  const updated = listData.map(item => ({
                    ...item,
                    checkedOut: true,
                    status: 'CheckedOut',
                  }));

                  setListData(updated);

                  // ✅ switch button
                  setIsSupervisorIn(true);
                }}
                style={styles.checkAllBtnOut}
              >
                <Image
                  source={require('../images/out.png')}
                  style={{ width: 18, height: 18 }}
                  tintColor="#C62828"
                />
                <Text style={styles.checkAllTextOut}> Check Out All</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  // 👉 optional reset / next action
                  console.log('Supervisor In clicked');
                }}
                style={styles.supervisorBtn}
              >

                <Text style={styles.supervisorText}>● Supervisor In</Text>
              </TouchableOpacity>
            ))

          )}
        </View>

        <View style={styles.statsRow}>
          {renderStat('8', 'Present', '#E8F5E9', '#43A047')}
          {renderStat('0', 'Absent', '#FFEBEE', '#C62828')}
          {renderStat('0', 'Checked Out', '#E3F2FD', '#1565C0')}
          {renderStat('0', 'Replaced', '#FFF3E0', '#E65100')}
        </View>
      </View>

      {/* LIST */}
      <FlatList
        // data={DATA}
        data={listData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={showConfirm} transparent animationType="slide">

        {/* OVERLAY */}
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowConfirm(false)}
        />

        {/* SHEET */}
        <View style={styles.sheet}>

          {/* HANDLE */}
          <View style={styles.handle} />

          {/* HEADER */}
          <View style={styles.modalHeader}>
            <View style={{
              flexDirection: "row", justifyContent: "center",
              alignItems: "center"
            }}>
              <View style={styles.person}>
                <Image
                  source={require('../images/person.png')} // your icon only
                  style={{
                    width: 18, height: 18,

                  }}
                  tintColor={"#1565C0"}

                />
              </View>

              <View>


                <Text style={styles.modalTitle}>Confirm Attendance</Text>
                <Text style={styles.modalSub}>Review before final submission</Text>
              </View>
            </View>

            <TouchableOpacity onPress={() => setShowConfirm(false)}>
              <Image
                source={require('../images/Button.png')}
                style={{ width: 34, height: 34, marginTop: 5 }}
              />
            </TouchableOpacity>
          </View>
          <View style={[styles.divider, {
            marginTop: 10,
          }]} />
          {/* STATS */}
          {/* <View style={styles.statsRow}>
            {renderStat('8', 'TOTAL', '#E3F2FD', '#1565C0')}
            {renderStat('0', 'PRESENT', '#E8F5E9', '#2E7D32')}
            {renderStat('8', 'ABSENT', '#FFEBEE', '#C62828')}
            {renderStat('0', 'REPLACED', '#FFF3E0', '#EF6C00')}
          </View> */}

          {/* INFO BOX */}
          {/* <View style={styles.infoBox}>
            <Image
              source={require('../images/Icon-4.png')}
              style={{ width: 20, height: 20, marginRight: 5 }}
              tintColor="#1565C0"
            />
            <Text style={styles.infoText}>
              0 of 8 workers marked present. 8 absent.
            </Text>
          </View> */}
          <Text style={{ fontSize: 14, color: '#1B5E20', marginTop: 10, fontWeight: 'bold' }}>
            ● {'Present (8)'}
          </Text>

          {/* LIST */}
          <FlatList
            // data={DATA}
            data={listData}
            keyExtractor={(item) => item.id}
            style={{ marginTop: 10 }}
            renderItem={({ item }) => (

              <View style={styles.absentCard}>

                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {item.name[0]}
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>

                  <View style={styles.metaRow}>
                    <Text style={styles.emp}>{item.emp}</Text>
                    <Text style={{

                      backgroundColor: item.gender === 'Male' ? '#E3F2FD' : '#FFEBEE',
                      paddingHorizontal: 8,
                      borderRadius: 10,
                      fontSize: 11,
                      marginRight: 6,
                      color: item.gender === 'Male' ? "#1565C0" : "#C2185B",
                      fontWeight: "600",
                      padding: 5
                    }}>{item.gender}</Text>
                  </View>
                </View>

                <View style={{
                  borderColor: '#A5D6A7',
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 20,
                  backgroundColor: Colors.white
                }}>
                  <Text style={styles.absentText}>Present</Text>
                </View>
              </View>
            )}
          />

          {/* FOOTER BUTTONS */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => setShowConfirm(false)}
            >
              <Text>Go Back</Text>
            </TouchableOpacity>

            <TouchableOpacity

              onPress={() => {
                setShowConfirm(false);

                // 🔥 mark all as present
                const updated = listData.map(item => ({
                  ...item,
                  status: 'Present'
                }));

                setListData(updated);

                // 🔥 switch UI
                setIsCheckedInAll(true);
              }}
              style={styles.confirmBtn}>
              <Image
                source={require('../images/crt.png')} // your icon only

                style={{ width: 20, height: 20, marginTop: 2 }} />
              <Text style={{ color: '#fff', fontWeight: '700' }}>
                Confirm 0 Present
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </Modal>


      {/* replace */}
      <Modal
        visible={showReplaceModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowReplaceModal(false)}
      >
        <View style={styles.modalOverlay}>

          {/* CLICK OUTSIDE TO CLOSE */}
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => setShowReplaceModal(false)}
          />

          <View style={styles.modalContainer}>

            {/* DRAG HANDLE */}
            <View style={styles.dragHandle} />

            {/* HEADER */}
            <View style={styles.modalHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={styles.iconBox}>
                  <Image source={require('../images/replace.png')} style={{ width: 25, height: 25 }} />
                </View>

                <View>
                  <Text style={styles.modalTitle}>Add Replacement</Text>
                  <Text style={styles.modalSub}>for {selectedUser?.name}</Text>
                </View>
              </View>

              <TouchableOpacity onPress={() => setShowReplaceModal(false)}>
                {/* <Text style={{ fontSize: 20 }}>✕</Text>
           */}
                <Image
                  source={require('../images/Button.png')}
                  style={{ width: 35, height: 35, marginTop: 5 }}
                />
              </TouchableOpacity>
            </View>

            {/* SELECTED USER CARD */}
            <View style={styles.userCard}>

              <View style={{ flexDirection: "row" }}>
                <View style={{
                  width: 45,
                  height: 45,
                  borderRadius: 20,
                  backgroundColor: '#FFCDD2',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 10,
                }}>
                  <Text style={{ color: '#C62828', fontWeight: '700' }}>
                    {selectedUser?.name?.[0]}
                  </Text>
                </View>

                <View>
                  <Text style={styles.userName}>{selectedUser?.name}</Text>
                  <Text style={styles.userSub}>Housekeeping · Absent</Text>
                </View>
              </View>

              <View>
                <Image source={require('../images/refresh.png')} style={{ width: 20, height: 20, marginRight: 5 }} />
              </View>
            </View>

            {/* INPUTS */}
            <View style={{
              flexDirection: "row",
              marginBottom: 10
            }}>
              <Image source={require('../images/profile.png')} style={{ width: 20, height: 20, marginRight: 5, marginTop: 10 }} tintColor={"#E65100"} />

              <Text style={styles.label}>Replacement Employee ID</Text>
              <Text style={{
                color: "red", marginTop: 8
              }}> *</Text>
            </View>
            <TextInput
              placeholder="Enter ID"
              style={styles.input}
              onChangeText={(t) => setForm({ ...form, empId: t })}
            />
            <View style={{
              flexDirection: "row",
              marginBottom: 10
            }}>
              <Image source={require('../images/profile.png')} style={{ width: 20, height: 20, marginRight: 5, marginTop: 10 }} tintColor={"#E65100"} />

              <Text style={styles.label}>Employee Name</Text>
              <Text style={{
                color: "red", marginTop: 8
              }}> *</Text>
            </View>
            <TextInput
              placeholder="Enter full name"
              style={styles.input}
              onChangeText={(t) => setForm({ ...form, name: t })}
            />

            <View style={{
              flexDirection: "row",
              marginBottom: 10
            }}>
              <Image source={require('../images/profile.png')} style={{
                width: 20, height: 20, marginRight: 5, marginTop: 10,

              }}
                tintColor={"#E65100"} />

              <Text style={styles.label}>Designation</Text>
              <Text style={{
                color: "red", marginTop: 8
              }}> *</Text>
            </View>
            <TextInput
              placeholder="Enter Designation"
              style={styles.input}
              onChangeText={(t) => setForm({ ...form, designation: t })}
            />

            {/* BUTTONS */}
            <View style={styles.bottomRow1}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowReplaceModal(false)}
              >
                <Text style={{
                  color: Colors.black,
                  fontWeight: "600",
                  fontSize: 16

                }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.submitBtn}
                onPress={() => setShowReplaceModal(false)}

              >
                <Image source={require('../images/replace.png')} style={{ width: 20, height: 20, marginRight: 5 }}
                  tintColor={Colors.white}
                />

                <Text style={{ color: '#fff', fontWeight: '700' }}>
                  Add Replacement
                </Text>
              </TouchableOpacity>
              {/* <TouchableOpacity activeOpacity={0.8} 
            //  onPress={handlePress}
             >
              
              <LinearGradient
                colors={['#E65100', '#FFB74D']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }} // 👈 135deg approx
                style={styles.submitBtn}
                onPress={() => console.log('Add Replacement pressed')}
              >
                <Text style={{ color: '#fff', fontWeight: '700' }}>
                  Add Replacement
                </Text>
              </LinearGradient>
              </TouchableOpacity> */}
            </View>

          </View>
        </View>
      </Modal>


    </SafeAreaView>
  );
};

export default TeamAttendance;

const renderStat = (count, label, bg, color) => (
  <View style={[styles.statBox, { backgroundColor: bg }]}>
    <Text style={[styles.statCount, { color }]}>{count}</Text>
    <Text style={[styles.statLabel, { color }]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  header: {
    padding: 16,
    // alignItems: 'center',
    backgroundColor: Colors.white,
    marginBottom: 15

  },

  title: {
    fontSize: 22,
    fontWeight: '700',
  },

  location: {
    borderWidth: 1,
    borderColor: '#90CAF9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  locationText: {
    color: '#1976D2',
    fontSize: 12,
  },

  tabRow: {
    flexDirection: 'row',
    marginTop: 16,
  },

  tabBtn: {
    flex: 1,
    // padding: 5,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    borderColor: "#E8E8E8",
    borderWidth: 1,
    marginRight: 10,
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center"
  },
  tabText: {
    color: '#6B7280',
    fontWeight: '400',
  },

  inactiveTab: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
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
    color: Colors.white,
    fontWeight: '400',
  },

  activeTab: {
    flex: 1,
    backgroundColor: '#0F2350',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center",
    marginLeft: 8,
  },

  inactiveText: {
    color: '#6B7280',
  },

  activeText: {
    color: '#fff',
    fontWeight: '600',
  },

  summaryCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    marginBottom: 5,

    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  date: {
    fontSize: 16,
    fontWeight: '700',
  },

  locationSub: {
    fontSize: 13,
    color: '#6B7280',
  },

  checkAllBtn: {
    borderWidth: 1,
    borderColor: '#A5D6A7',
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },

  checkAllText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  checkAllBtnOut: {
    borderWidth: 1,
    borderColor: '#FFCDD2',
    backgroundColor: "#FFEBEE",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  supervisorBtn: {
    borderWidth: 1,
    borderColor: '#A5D6A7',
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  supervisorText: {
    color: '#1B5E20', fontWeight: "600"
  },
  checkAllTextOut: {
    color: '#C62828',
    fontWeight: '600',
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  statBox: {
    width: '23%',
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
  },

  statCount: {
    fontSize: 18,
    fontWeight: '700',
  },

  statLabel: {
    fontSize: 10,
    fontWeight: "600"
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    borderLeftWidth: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#FECACA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  person: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#B91C1C',
    fontWeight: '700',
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  emp: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    borderRadius: 10,
    fontSize: 11,
    marginRight: 6,
    color: "#1565C0",
    fontWeight: "600",
    padding: 5
  },

  gender: {
    paddingHorizontal: 8,
    borderRadius: 10,
    fontSize: 11,
    marginRight: 6,
    fontWeight: "600",
    padding: 5
  },

  male: {
    backgroundColor: '#E3F2FD',
    color: '#1565C0',
  },

  female: {
    backgroundColor: '#FCE4EC',
    color: '#C2185B',
  },

  dept: {
    fontSize: 14,
    color: '#6B7280',
  },

  absentBadge: {
    borderWidth: 1,
    borderColor: '#FFCDD2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: "#FFEBEE"
  },

  absentText: {
    color: '#1B5E20',
    fontSize: 14,
    fontWeight: "600",

  },

  bottomRow: {
    flexDirection: 'row',
  },

  checkInBtn: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    padding: 14,
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    flexDirection: "row",
    justifyContent: "center"
  },

  replaceBtn: {
    flex: 1,
    backgroundColor: '#FFF3E0',
    padding: 14,
    alignItems: 'center',
    borderBottomRightRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    borderLeftWidth: 4,
    borderLeftColor: "#FFE0B2"
  },

  checkInText: {
    color: '#2E7D32',
    fontWeight: '600',
  },

  replaceText: {
    color: '#EF6C00',
    fontWeight: '600',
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

  // Model
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  sheet: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '85%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 16,
  },

  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    alignSelf: 'center',
    borderRadius: 2,
    marginBottom: 10,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
  },

  modalSub: {
    fontSize: 13,
    color: '#777',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },

  infoBox: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoText: {
    color: '#1565C0',
    fontWeight: '600',
  },

  absentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderWidth: 1,
    borderColor: '#A5D6A7',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },



  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  backBtn: {
    backgroundColor: '#F7F8FA',
    padding: 14,
    borderRadius: 12,
    width: '45%',
    alignItems: 'center',
  },

  confirmBtn: {
    backgroundColor: '#43A047',
    padding: 14,
    borderRadius: 12,
    width: '50%',
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center",


    gap: 5
  },



  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    // marginTop: 10,
  },

  detailBox: {
    flex: 1,
    padding: 10,
    borderRadius: 12,
    marginRight: 6,
  },

  checkoutBox: {
    backgroundColor: '#FFEBEE',
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },

  otBox: {
    backgroundColor: '#F3F4F6',
  },

  detailLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
    fontWeight: '600',
  },

  timeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111',
  },

  checkoutBtn: {
    marginTop: 10,
    backgroundColor: '#FFEBEE',
    padding: 14,
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  done: {
    marginTop: 10,
    backgroundColor: '#E3F2FD',
    padding: 14,
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  checkoutText: {
    color: '#C62828',
    fontWeight: '700',
  },
  doneText: {
    color: '#1565C0',
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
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

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
  },

  modalSub: {
    fontSize: 12,
    color: '#777',
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between",
    backgroundColor: '#FFEBEE',
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
    borderColor: "#FFCDD2",
    borderWidth: 1
  },


  userName: {
    fontWeight: '700',
    color: "#C62828"
  },

  userSub: {
    color: '#EF9A9A',
  },

  label: {
    marginTop: 10,
    marginBottom: 4,
    fontWeight: '600',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
  },

  bottomRow1: {
    flexDirection: 'row',
    marginTop: 20
  },

  cancelBtn: {
    flex: 1,
    backgroundColor: '#eee',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 10,

  },

  submitBtn: {
    flex: 1,
    backgroundColor: '#E65100',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: "row", justifyContent: "center"
  },

  stepBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    justifyContent: 'space-between',
    backgroundColor: '#F7F8FA',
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
    backgroundColor: '#43A047',
    alignItems: 'center',
    justifyContent: 'center',
  },

  inactiveCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  inactiveCircle1: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#E0E0E0",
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
    backgroundColor: '#43A047',

  },
  line1: {
    height: 3,
    flex: 1,
    backgroundColor: '#ccc',
  },
});