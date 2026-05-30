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
  SafeAreaView,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../assets/colors';
import { Fonts } from '../assets/fonts';
import Icon from 'react-native-vector-icons/Ionicons';
import Geolocation from 'react-native-geolocation-service';
import LeaveScreen from './LeaveScreen';
import moment from 'moment';
import reverseGeoCodeService from '../config/reverseGeoCodeService';





const HomeScreen = () => {
  const navigation = useNavigation();
  // const [empId, setempId] = useState(null);
  const [empId, setEmpId] = useState(null);

const [currentAddress, setCurrentAddress] = useState('');

  // useEffect(() => {
  //   const loadempId = async () => {
  //     const r = await AsyncStorage.getItem('@user_empId');
  //     setempId(r);
  //     console.log('empId:', r);
  //   };
  //   loadempId();
  // }, []);
  useEffect(() => {
    const loadempId = async () => {
      const empId = await AsyncStorage.getItem('@empId');
      setEmpId(empId);
      console.log('empId:', empId);
    };
    loadempId();
  }, []);

  useEffect(() => {
    const getToken = async () => {
      const token = await AsyncStorage.getItem('@auth_token');
      console.log("token-->", token);
    };

    getToken();
  }, []);


  useEffect(() => {
    const initLocation = async () => {
      const hasPermission = await requestLocationPermission();

      if (hasPermission) {
        checkLocationEnabled();
      }
    };

    initLocation();
  }, []);



  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert(
            'Permission Required',
            'Location permission is needed for attendance'
          );
          return false;
        }
      } else {
        const auth = await Geolocation.requestAuthorization('whenInUse');
        if (auth !== 'granted') {
          Alert.alert(
            'Permission Required',
            'Location permission is needed'
          );
          return false;
        }
      }

      return true;
    } catch (err) {
      console.log(err);
      return false;
    }
  };


  // const checkLocationEnabled = () => {
  //   Geolocation.getCurrentPosition(
  //     (position) => {
  //       console.log('Location enabled ✅', position.coords);
  //     },
  //     (error) => {
  //       console.log('Location error ❌', error);

  //       if (error.code === 2) {
  //         Alert.alert(
  //           'Enable Location',
  //           'Please turn on your location services'
  //         );
  //       }
  //     },
  //     {
  //       enableHighAccuracy: true,
  //       timeout: 15000,
  //       maximumAge: 10000,
  //     }
  //   );
  // };
  const checkLocationEnabled = () => {
  Geolocation.getCurrentPosition(
    async (position) => {
      console.log('Location enabled ✅', position.coords);

      const { latitude, longitude } = position.coords;

      try {
        const response =
          await reverseGeoCodeService.fetchLocations(
            latitude,
            longitude
          );

        console.log(
          'REVERSE GEO RESPONSE --->',
          response
        );

        // if (
        //   response?.results &&
        //   response.results.length > 0
        // ) {
        //   const address =
        //     response.results[0].formatted_address;

        //   setCurrentAddress(address);
        // }
        if (
  response?.results &&
  response.results.length > 0
) {

  const addressComponents =
    response.results[0].address_components;

  const getAddressPart = (types) => {
    const component = addressComponents.find(item =>
      types.some(type => item.types.includes(type))
    );

    return component?.long_name || '';
  };

  const street =
    getAddressPart(['route']) ||
    getAddressPart([
      'sublocality',
      'sublocality_level_1',
    ]);

  const city =
    getAddressPart(['locality']) ||
    getAddressPart([
      'administrative_area_level_2',
    ]);

  const district =
    getAddressPart([
      'administrative_area_level_3',
    ]);

  const state =
    getAddressPart([
      'administrative_area_level_1',
    ]);

  const region =
    getAddressPart(['country']);

  const formattedAddress = [
    // street,
    city,
    district,
    state,
    // region,
  ]
    .filter(Boolean)
    .join(', ');
console.log("formated address------>",formattedAddress)
  setCurrentAddress(formattedAddress);
}
      } catch (error) {
        console.log(
          'ADDRESS ERROR --->',
          error
        );
      }
    },
    (error) => {
      console.log('Location error ❌', error);

      if (error.code === 2) {
        Alert.alert(
          'Enable Location',
          'Please turn on your location services'
        );
      }
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 10000,
    }
  );
};


  const renderStat = (value, label, bg = '#F3F4F6', color = '#111') => (
    <View style={[styles.statBox, { backgroundColor: bg }]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={[styles.statValues, { color }]}>{label}</Text>
    </View>
  );


const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good Morning';
  } else if (hour < 17) {
    return 'Good Afternoon';
  } else if (hour < 21) {
    return 'Good Evening';
  } else {
    return 'Good Night';
  }
};


const requestCameraPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'Camera permission is required for Face Check-In',
          buttonPositive: 'OK',
        }
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    return true; // iOS
  } catch (error) {
    console.log('Camera Permission Error:', error);
    return false;
  }
};

const checkLocationServiceEnabled = () => {
  return new Promise((resolve) => {
    Geolocation.getCurrentPosition(
      () => {
        resolve(true);
      },
      (error) => {
        console.log('Location Service Error:', error);

        if (error.code === 2) {
          Alert.alert(
            'Enable Location',
            'Please enable location services'
          );
        }

        resolve(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );
  });
};

const handleFaceCheckIn = async () => {
  // Camera Permission
  console.log("handleFaceCheckIn--->")
  const hasCameraPermission = await requestCameraPermission();

  if (!hasCameraPermission) {
    Alert.alert(
      'Permission Required',
      'Camera permission is needed for Face Check-In'
    );
    return;
  }

  // Location Permission
  const hasLocationPermission = await requestLocationPermission();

  if (!hasLocationPermission) {
    return;
  }

  // Location Enabled Check
  const isLocationEnabled = await checkLocationServiceEnabled();

  if (!isLocationEnabled) {
    return;
  }

  // Navigate
  navigation.navigate('FaceCheckIn');
};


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
            <Text style={styles.greeting}>
               {getGreeting()},
            </Text>
            <Text style={styles.name}>Arjun 👋</Text>
          </View>

          <TouchableOpacity style={[styles.bell, {
            marginTop: 30,
            marginRight: 20
          }]} onPress={() => navigation.navigate('Notification')}>
            <Icon name="notifications-outline" size={22} color={Colors.black} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>5</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.divider} />


        {/* DATE */}
        <Text style={styles.date}>
       {moment().format('dddd, D MMMM YYYY')}
        </Text>

        {/* ALERT */}


        {empId === 'WXXM001' || empId === 'WXXM002' ?



          <>
            <TouchableOpacity
            onPress={()=>{
              navigation.navigate('LeaveMain')
            }}
            style={styles.alertBox}>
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

            </TouchableOpacity>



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
                    marginTop: 10, marginRight: 5

                  }}

                />
                <Text style={styles.locations}>
                 {currentAddress || 'Fetching location...'}
                  </Text>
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
                  // onPress={() => navigation.navigate('FaceCheckIn')}
                  onPress={handleFaceCheckIn}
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



            {/* SALARY CARD */}
            <View style={styles.card}>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                {/* <View> */}
                <Text style={styles.month}>February 2026</Text>

                <Text style={{
                  color: Colors.white,
                  fontSize: 14,
                  fontWeight: '600',
                  backgroundColor: Colors.lightBlue,
                  paddingTop: 5,
                  paddingBottom: 5,
                  paddingLeft: 12,
                  paddingRight: 12,
                  borderRadius: 10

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


              <View style={styles.actionRow}>
                <TouchableOpacity 
                onPress={()=>{
                  navigation.navigate('PaySlipDetails')
                }}
                style={styles.viewBtn}>
                  <Text style={styles.viewBtnText}>View</Text>
                </TouchableOpacity>

                <TouchableOpacity
                
                style={styles.downloadBtn}>
                  <Text style={styles.downloadText}>Download</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* BOTTOM CARDS */}
            <View style={styles.bottomRow}>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('ApplyLeave')
                }}
                style={styles.purpleCard}>
                <Image
                  source={require('../images/Container-4.png')} // your icon only
                  style={{
                    width: 40, height: 40, margin: 5,
                  }}

                />
                <Text style={styles.bottomText}>Apply Leave</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('PayslipList')
                }}
                style={styles.blueCard}>
                <Image
                  source={require('../images/Container-3.png')} // your icon only
                  style={{
                    width: 40, height: 40, margin: 5,
                  }}

                />
                <Text style={styles.bottomText1}>View Payslips</Text>
              </TouchableOpacity>
            </View>

            {
              empId === 'WXXM002' &&
              <View style={styles.bottomRow}>
                <TouchableOpacity 
                 onPress={() => {
                  navigation.navigate('SitesTasks')
                }}
                style={styles.purpleCard1}>
                  <Image
                    source={require('../images/Container-4.png')} // your icon only
                    style={{
                      width: 40, height: 40, margin: 5,
                    }}

                  />
                  <Text style={{
                    color: "#1FA258",
                    fontSize: 14,
                    fontWeight: "600",
                    marginTop: 15
                  }}>Site Task</Text>
                </TouchableOpacity>

               <TouchableOpacity 
                 onPress={() => {
                  navigation.navigate('MySites')
                }}
                style={styles.blueCard1}>
                  <Image
                    source={require('../images/Container-3.png')} // your icon only
                    style={{
                      width: 40, height: 40, margin: 5,
                    }}

                  />
                  <Text style={{
                    color: "#C07915",
                    fontSize: 14,
                    fontWeight: "600",
                    marginTop: 15
                  }}>Site Visit</Text>
                </TouchableOpacity>
              </View>
            }




          </>
          :
          // {/* <></> */}
          <>












            <View style={styles.cards}>
              <Text style={styles.cardTitle}>OWN ATTENDANCE</Text>
              <View style={{
                flexDirection: "row",
                alignItems: "center"
              }}>


                <View style={{
                  width: 10,
                  height: 10,
                  backgroundColor: Colors.success,
                  borderRadius: 10,
                  marginRight: 6,
                }} />


                <View>


                  <Text style={styles.checkTexts}>Checked In · 07:00 AM</Text>
                  <View style={{
                    flexDirection: "row"
                  }}>


                    <Image
                      source={require('../images/Icon-3.png')} // your icon only
                      style={{
                        width: 15, height: 15,
                        marginTop: 3, marginRight: 5

                      }}

                    />
                    <Text style={styles.subText}>
                      Infosys Campus · Geo-fenced ✓
                    </Text>
                  </View>

                </View>
              </View>

              <TouchableOpacity style={styles.primaryBtn}>
                <Image
                  source={require('../images/Icon-6.png')} // your icon only
                  style={{
                    width: 15, height: 15, margin: 5,
                  }}

                />
                <Text style={styles.primaryText}>Face Check-Out</Text>
              </TouchableOpacity>
            </View>

            {/* TEAM TODAY */}
            <View style={styles.card}>
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>


                  <Image
                    source={require('../images/person.png')} // your icon only
                    style={{
                      width: 18, height: 18,
                    }}
                    tintColor={Colors.blue}

                  />
                  <Text style={styles.sectionTitle}> Team Today</Text>
                </View>
                <View style={styles.unmarked}>
                  <Text style={styles.unmarkedText}>2 unmarked</Text>
                </View>
              </View>

              <View style={styles.statsRow}>
                {renderStat('8', 'Total')}
                {renderStat('5', 'Present', '#E8F5E9', '#2E7D32')}
                {renderStat('2', 'Unmarked', '#FFF3E0', '#E65100')}
              </View>

              <TouchableOpacity 
              onPress={()=>{
                navigation.navigate('TeamAttendance');
              }}
              style={styles.primaryBtn}>
                <Text style={styles.primaryText}>Team Attendance {'>'}</Text>

              </TouchableOpacity>
            </View>

            {/* TASKS */}
            <View style={styles.card}>
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    source={require('../images/tasktoday.png')} // your icon only
                    style={{
                      width: 18, height: 18,
                    }}
                    tintColor={Colors.blue}

                  />
                  <Text style={styles.sectionTitle}> Tasks Today</Text>
                </View>
                <Text style={styles.small}>2/6</Text>
              </View>

              <View style={styles.progressBar}>
                <View style={styles.progressFill} />
              </View>

              <View style={styles.statsRow}>
                {renderStat('2', 'Done', '#E8F5E9', '#2E7D32')}
                {renderStat('3', 'Pending', '#E3F2FD', '#1565C0')}
                {renderStat('1', 'Overdue', '#FFEBEE', '#C62828')}
              </View>

              <TouchableOpacity 
              onPress={()=>{
                navigation.navigate('TodayTasks')
              }}
              style={styles.outlineBtn}>
                <Text style={styles.outlineText}>View Tasks</Text>
              </TouchableOpacity>
            </View>

            {/* INVENTORY ALERT */}
            <View style={[styles.card, styles.warningCard]}>
              <View style={styles.row1}>
                <View style={{
                  backgroundColor: "#FFF3E0",
                  padding: 8,
                  borderRadius: 10
                }}>
                  <Image
                    source={require('../images/Icon-2.png')}
                    style={styles.icon}
                  />
                </View>
                <View style={{ marginLeft: 10 }}>
                  <Text style={styles.warningTitle}>
                    3 items below minimum
                  </Text>
                  <Text style={styles.subText}>
                    Low / out of stock at your site
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('SiteStock'); // ✅ correct

                }}
                style={styles.orangeBtn}>
                <Text style={styles.primaryText}>View Inventory</Text>
              </TouchableOpacity>
            </View>

          </>

        }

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

  row1: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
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

  locations: {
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
    marginTop: -5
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
    marginTop: 5,
    marginBottom: 5,
    marginLeft: 20, marginRight: 20,
    gap: 10,
  },

  purpleCard: {
    width: "48%",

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
  purpleCard1: {
    width: "48%",

    flexDirection: "row",
    backgroundColor: '#E5F5EF',
    padding: 10,
    borderRadius: 14,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  blueCard: {
    width: "48%",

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
  blueCard1: {
    width: "48%",
    flexDirection: "row",
    backgroundColor: '#FDE3E3',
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
  },
  location: {
    color: '#1976D2',
    fontWeight: '600',
    fontSize: 12,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
  },

  bellWrapper: {
    position: 'relative',
  },

  bell: {
    width: 26,
    height: 26,
  },

  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    backgroundColor: '#D32F2F',
    borderRadius: 10,
    paddingHorizontal: 5,
  },

  badgeText: {
    color: '#fff',
    fontSize: 10,
  },

  date: {
    marginHorizontal: 16,
    marginBottom: 10,
    color: '#666',
  },




  // own



  cards: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 12,
    color: '#888',
    marginBottom: 8,
  },

  checkTexts: {
    fontSize: 16,
    fontWeight: '600',
  },

  subText: {
    color: '#777',
    marginBottom: 10,
  },

  primaryBtn: {
    backgroundColor: '#142B5C',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center"
  },

  primaryText: {
    color: '#fff',
    fontWeight: '600',
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },

  unmarked: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  unmarkedText: {
    color: '#E65100',
    fontSize: 12,
    fontWeight: '600',
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },

  statBox: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },

  statValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  statValues: {
    fontSize: 12,
    fontWeight: '500',
  },

  statLabel: {
    fontSize: 12,
    color: '#777',
  },

  progressBar: {
    height: 6,
    backgroundColor: '#eee',
    borderRadius: 10,
    marginVertical: 10,
  },

  progressFill: {
    width: '40%',
    height: 6,
    backgroundColor: '#1976D2',
    borderRadius: 10,
  },

  outlineBtn: {
    borderWidth: 1.5,
    borderColor: '#1976D2',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  outlineText: {
    color: '#1976D2',
    fontWeight: '600',
  },

  warningCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#E65100',
  },

  // row: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  // },

  icon: {
    width: 26,
    height: 26,

  },

  warningTitle: {
    fontWeight: '700',
    fontSize: 16,
  },

  orangeBtn: {
    backgroundColor: '#E65100',
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  small: {
    color: '#777',
  },
});