import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
  Alert,
  Dimensions,
  Image
} from 'react-native';
import { Camera, useCameraDevice, useFrameProcessor } from 'react-native-vision-camera';
// import { useFaceDetector } from 'react-native-vision-camera-face-detector';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { runOnJS } from 'react-native-reanimated';
import Geolocation from 'react-native-geolocation-service';
import { Colors } from '../assets/colors';

const { width, height } = Dimensions.get('window');

const FaceCheckIn = ({ navigation }) => {
  const device = useCameraDevice('front');
  const cameraRef = useRef(null);

  const [isReady, setIsReady] = useState(false);
  const [capturedImages, setCapturedImages] = useState([]);
  const [isCapturing, setIsCapturing] = useState(false);
  // const [faceMessage, setFaceMessage] = useState('Detecting Face...');
  const [faceMessage, setFaceMessage] = useState('Preparing camera...');
  const [showSuccess, setShowSuccess] = useState(false);
  const [locationShowSuccess, setlocationShowSuccess] = useState(false);
  const [indentityShowSuccess, setindentityShowSuccess] = useState(false);
  const [OutsitehowSuccess, setOutsitehowSuccess] = useState(false);




  const isCapturingRef = useRef(false);
  const captureIntervalRef = useRef(null);
  const captureCountRef = useRef(0);
  const navigationTriggeredRef = useRef(false);


  const [empId, setEmpId] = useState(null);


  // Initialize face detector
  const faceDetectorOptions = useRef({
    performanceMode: 'accurate',
    classificationMode: 'none',
    contourMode: 'none',
    windowWidth: width,
    windowHeight: height,
  }).current;

  // const { detectFaces } = useFaceDetector(faceDetectorOptions);

  useEffect(() => {
    const loadempId = async () => {
      const empId = await AsyncStorage.getItem('@empId');
      setEmpId(empId);
      console.log('empId:', empId);
    };
    loadempId();
  }, []);

  // PERMISSIONS ON LOAD
  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    try {
      // CAMERA
      let cameraPermission;

      if (Platform.OS === 'ios') {
        cameraPermission = await Camera.requestCameraPermission();
      } else {
        cameraPermission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA
        );
      }

      if (
        cameraPermission !== 'granted' &&
        cameraPermission !== PermissionsAndroid.RESULTS.GRANTED
      ) {
        Alert.alert('Permission Denied', 'Camera permission required');
        return;
      }

      // LOCATION
      let locationPermission;

      if (Platform.OS === 'ios') {
        locationPermission = await Geolocation.requestAuthorization('whenInUse');
      } else {
        locationPermission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
      }

      if (
        locationPermission !== 'granted' &&
        locationPermission !== PermissionsAndroid.RESULTS.GRANTED
      ) {
        Alert.alert('Permission Denied', 'Location permission required');
        return;
      }

      setIsReady(true);
    } catch (err) {
      console.log(err);
    }
  };

  // CHECK FACE ALIGNMENT
  // const checkFaceAlignment = (bounds) => {
  //   try {
  //     const box = bounds;

  //     // Calculate face position
  //     const faceCenterX = box.x + box.width / 2;
  //     const faceCenterY = box.y + box.height / 2;

  //     // Box boundaries (260x260 box at center)
  //     const boxLeft = (width - 260) / 2;
  //     const boxTop = (height - 260) / 2 + 60;
  //     const boxRight = boxLeft + 260;
  //     const boxBottom = boxTop + 260;

  //     // Check if face is within the scan box
  //     const isInBox = 
  //       faceCenterX > boxLeft && 
  //       faceCenterX < boxRight && 
  //       faceCenterY > boxTop && 
  //       faceCenterY < boxBottom;

  //     // Check face size
  //     const faceArea = box.width * box.height;
  //     const boxArea = 260 * 260;
  //     const sizeRatio = faceArea / boxArea;
  //     const isSizeValid = sizeRatio > 0.2 && sizeRatio < 0.7;

  //     if (!isInBox) {
  //       return { valid: false, message: 'Move face to center of box' };
  //     }

  //     if (!isSizeValid) {
  //       if (sizeRatio <= 0.2) {
  //         return { valid: false, message: 'Move closer to camera' };
  //       } else {
  //         return { valid: false, message: 'Move farther from camera' };
  //       }
  //     }

  //     return { valid: true, message: '✓ Face detected! Capturing...' };
  //   } catch (error) {
  //     console.error('Alignment check error:', error);
  //     return { valid: false, message: 'Detection error' };
  //   }
  // };

  // TAKE PHOTO FUNCTION
  const takePhoto = async () => {
    if (cameraRef.current && cameraRef.current.takePhoto && !navigationTriggeredRef.current) {
      try {
        const photo = await cameraRef.current.takePhoto({
          qualityPrioritization: 'quality',
          flash: 'off',
          enableShutterSound: false,
        });

        console.log(`📸 Photo ${captureCountRef.current + 1}/4 taken!`);

        setCapturedImages(prev => {
          const newImages = [...prev, photo];
          console.log(`Total captured: ${newImages.length}/4`);

          // When we have 4 photos, navigate to HomeScreen
          if (newImages.length === 4 && !navigationTriggeredRef.current) {
            navigationTriggeredRef.current = true;
            console.log('✅ All 4 photos captured! Navigating to HomeScreen...');
            setlocationShowSuccess(true);

            // Stop capturing
            if (captureIntervalRef.current) {
              clearInterval(captureIntervalRef.current);
              captureIntervalRef.current = null;
            }

            // Get location and navigate
            setTimeout(() => {


              handleCheckInAndNavigate(newImages);
            }, 2000);
          }

          return newImages;
        });

        captureCountRef.current += 1;
        return true;
      } catch (e) {
        console.log('Error taking photo:', e);
        return false;
      }
    }
    return false;
  };

  // HANDLE CHECK-IN AND NAVIGATE
  const handleCheckInAndNavigate = async (images) => {
    console.log('📍 Getting current location...');
    // setindentityShowSuccess(true)
    Geolocation.getCurrentPosition(
      position => {
        console.log('📍 Location captured:', position.coords);

        // Prepare data for HomeScreen
        const checkInData = {
          images: images.map(img => ({
            path: img.path,
            timestamp: img.timestamp,
          })),
          location: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          },
          checkInTime: new Date().toISOString(),
          totalPhotos: images.length,
        };

        console.log('📤 Navigating with check-in data');
        // 👉 Step 2: Show Identity UI
        setlocationShowSuccess(false);

        if (empId === 'WXXM001') {
          setShowSuccess(true);
          setTimeout(() => {
            navigation.goBack()
          }, 2000);
        }

        else {
          if (empId === 'WXXM003' || 'WXXM002') {
            setindentityShowSuccess(true);
          } else {
            setShowSuccess(true);
          }

          // 👉 Delay to show identity screen
          setTimeout(() => {

            // 👉 Step 3: Show Success UI
            setindentityShowSuccess(false);
            setShowSuccess(true);

            // 👉 Navigate after success
            setTimeout(() => {
              // navigation.goBack();
              setShowSuccess(false);
              if (empId === 'WXXM003' || 'WXXM002') {
                setOutsitehowSuccess(true)
              }
              setTimeout(() => {
                navigation.goBack();
              }, 2000);

            }, 2500);

          }, 2000); // identity screen duration
        }
        if (empId === 'WXXM003' || 'WXXM002') {
          setindentityShowSuccess(true);
        } else {
          setShowSuccess(true);
        }

        // 👉 Delay to show identity screen
        // setTimeout(() => {

        //   // 👉 Step 3: Show Success UI
        //   setindentityShowSuccess(false);
        //   setShowSuccess(true);

        //   // 👉 Navigate after success
        //   setTimeout(() => {
        //     // navigation.goBack();
        //     setShowSuccess(false);
        //     if (empId === 'WXXM003' || 'WXXM002') {
        //       setOutsitehowSuccess(true)
        //     }
        //     setTimeout(() => {
        //       // navigation.goBack();
        //     }, 2000);

        //   }, 2500);

        // }, 2000); // identity screen duration
        // Navigate to HomeScreen with data
        // navigation.replace('HomeScreen', { 
        //   // checkInData: checkInData,
        //   // checkInComplete: true 
        // });
      },
      error => {
        console.log('❌ Location error:', error);
        // Navigate even without location
        // navigation.replace('HomeScreen', { 
        //   // images: images.map(img => img.path),
        //   // checkInComplete: true,
        //   // locationError: true
        // });
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );
  };

  // AUTO CAPTURE 4 IMAGES WHEN FACE IS DETECTED
  // useEffect(() => {
  //   // Clear existing interval
  //   if (captureIntervalRef.current) {
  //     clearInterval(captureIntervalRef.current);
  //     captureIntervalRef.current = null;
  //   }

  //   // Start capturing when face is detected and we haven't taken 4 photos yet
  //   if (
  //     faceMessage === '✓ Face detected! Capturing...' && 
  //     capturedImages.length < 4 && 
  //     !isCapturingRef.current &&
  //     !navigationTriggeredRef.current
  //   ) {
  //     console.log('✅ Face detected! Starting capture sequence...');
  //     isCapturingRef.current = true;
  //     setIsCapturing(true);

  //     // Small delay before first capture
  //     setTimeout(async () => {
  //       if (!navigationTriggeredRef.current) {
  //         await takePhoto();

  //         // Set interval for remaining photos
  //         if (capturedImages.length < 4 && !navigationTriggeredRef.current) {
  //           captureIntervalRef.current = setInterval(async () => {
  //             if (capturedImages.length < 4 && !navigationTriggeredRef.current) {
  //               await takePhoto();

  //               // If we've taken all 4 photos, stop the interval
  //               if (captureCountRef.current >= 4) {
  //                 if (captureIntervalRef.current) {
  //                   clearInterval(captureIntervalRef.current);
  //                   captureIntervalRef.current = null;
  //                 }
  //               }
  //             } else if (capturedImages.length >= 4) {
  //               if (captureIntervalRef.current) {
  //                 clearInterval(captureIntervalRef.current);
  //                 captureIntervalRef.current = null;
  //               }
  //             }
  //           }, 1200);
  //         }
  //       }
  //     }, 800);
  //   }

  //   return () => {
  //     if (captureIntervalRef.current) {
  //       clearInterval(captureIntervalRef.current);
  //       captureIntervalRef.current = null;
  //     }
  //   };
  // }, [faceMessage, capturedImages.length]);
  // useEffect(() => {
  //   if (!isReady || navigationTriggeredRef.current) return;

  //   console.log('🚀 Starting automatic capture...');

  //   isCapturingRef.current = true;
  //   setIsCapturing(true);
  //   setFaceMessage('Detecting face...');

  //   const startCapture = async () => {
  //     for (let i = 0; i < 4; i++) {
  //       if (navigationTriggeredRef.current) break;

  //       await takePhoto();

  //       // delay between shots
  //       await new Promise(res => setTimeout(res, 1000));
  //     }
  //   };

  //   startCapture();
  // }, [isReady]);
  useEffect(() => {
    if (!isReady) return;

    startSafeCapture();
  }, [isReady]);

  const startSafeCapture = async () => {
    if (isCapturingRef.current) return;

    isCapturingRef.current = true;
    setIsCapturing(true);
    setFaceMessage('Capturing photos...');

    captureNext();
  };


  const captureNext = async () => {
    if (navigationTriggeredRef.current) return;

    if (captureCountRef.current >= 4) return;

    try {
      const photo = await cameraRef.current.takePhoto({
        qualityPrioritization: 'quality',
        flash: 'off',
      });

      captureCountRef.current += 1;

      setCapturedImages(prev => {
        const updated = [...prev, photo];

        console.log(`📸 ${updated.length}/4`);

        if (updated.length === 4) {
          navigationTriggeredRef.current = true;

          setlocationShowSuccess(true);

          setTimeout(() => {
            handleCheckInAndNavigate(updated);
          }, 1500);
        }

        return updated;
      });

      // wait before next capture (IMPORTANT)
      setTimeout(() => {
        captureNext();
      }, 1200);

    } catch (e) {
      console.log('❌ Capture failed:', e);

      // retry instead of crash
      setTimeout(() => {
        captureNext();
      }, 1000);
    }
  };
  // FRAME PROCESSOR FOR FACE DETECTION
  // const frameProcessor = useFrameProcessor((frame) => {
  //   'worklet';

  //   try {
  //     const faces = detectFaces(frame);

  //     if (faces && faces.length > 0 && !navigationTriggeredRef.current) {
  //       // Get the first face
  //       const face = faces[0];
  //       console.log('Face detected:', face);  

  //       // Create serializable bounds
  //       const bounds = {
  //         x: face.bounds.x,
  //         y: face.bounds.y,
  //         width: face.bounds.width,
  //         height: face.bounds.height,
  //       };

  //       // Check alignment
  //       const result = checkFaceAlignment(bounds);

  //       // Update message
  //       if (result.valid) {
  //         runOnJS(setFaceMessage)(result.message);
  //       } else {
  //         runOnJS(setFaceMessage)(result.message);
  //       }
  //     } else if (!navigationTriggeredRef.current) {
  //       runOnJS(setFaceMessage)('Position face in box');
  //     }
  //   } catch (error) {
  //     console.log('Face detection error:', error);
  //   }
  // }, [detectFaces]);

  // LOADING STATE
  if (!isReady || !device) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: 'white', textAlign: 'center', marginTop: 50 }}>
          {!device ? 'Loading camera...' : 'Requesting permissions...'}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Face Check-In</Text>
          <Text style={styles.subtitle}>Location auto detected</Text>
        </View>

        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => {
            Alert.alert('Exit', 'Are you sure you want to exit?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Exit', onPress: () => navigation.goBack() }
            ]);
          }}
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* SUCCESS MESSAGE */}
      {showSuccess && (

        <View style={styles.successContainer}>

          <Image
            source={require('../images/cin.png')} // your icon only
            style={{
              width: 115, height: 115,
              marginTop: -20,
              // marginLeft: 'auto'
            }}

          />

          {
            empId === 'WXXM001' &&
            <Text style={styles.successTitle}>Checked In!</Text>

          }
          {
            (empId === 'WXXM003' || empId === 'WXXM002') && (
              <>
                <Text
                  style={{
                    color: '#34D399',
                    fontSize: 14,
                    fontWeight: '700',
                    marginTop: 10,
                  }}
                >
                  Within Site Geo-Fence
                </Text>

                <Text
                  style={{
                    color: Colors.white,
                    fontSize: 14,
                    fontWeight: '700',
                    marginTop: 15,
                    marginBottom: 15,
                  }}
                >
                  Infosys Campus - Block A
                </Text>
              </>
            )
          }
          {/* {
            !empId === 'WXXM003' && */}
          {
            empId === 'WXXM001' &&
            <Text style={styles.timeText}>
              {new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          }
          {/* // } */}

          {
            (empId === 'WXXM003' || empId === 'WXXM002') && (
              <>
                <View style={[styles.locationPill, {
                  backgroundColor: empId === 'WXXM003' ? '#34D3994D' : 'rgba(255,255,255,0.08)',
                  borderColor: empId === 'WXXM003' ? ' #1bdda026' : 'rgba(255,255,255,0.08)',
                  borderWidth: 1

                }]}>
                  <Image
                    source={require('../images/Icon-3.png')} // your icon only
                    style={{
                      width: 20, height: 20,
                      marginRight: 5
                    }}
                    tintColor={"#34D399"}

                  />
                  <Text style={[styles.locationText, {
                    color: '#34D399',
                    fontWeight: "600"

                  }]}>18 m from site centre</Text>
                </View>
                <Text style={[styles.locationText, {
                  color: Colors.grey,
                  marginTop: 10
                  // fontWeight:"600"

                }]}>Recording Attendance...</Text>

              </>
            )
          }

          {
            empId === 'WXXM001' &&
            <View style={[styles.locationPill, {
              backgroundColor: 'rgba(255,255,255,0.08)',

            }]}>
              <Image
                source={require('../images/Icon-3.png')} // your icon only
                style={{
                  width: 20, height: 20,
                  marginRight: 5
                }}

              />
              <Text style={[styles.locationText, {
                color: '#94A3B8E5',

              }]}>MG Road, Bengaluru</Text>
            </View>
          }
        </View>
      )}
      {/* location */}
      {!showSuccess && locationShowSuccess && (

        <View style={styles.successContainer}>

          <Image
            source={require('../images/getlocation.png')} // your icon only
            style={{
              width: 115, height: 115,
              marginTop: -20,
              // marginLeft: 'auto'
            }}

          />


          <Text style={styles.successTitle1}>Getting Location</Text>
          <View style={styles.locationPill1}>

            <Text style={[styles.locationText, {
              color: '#94A3B8E5',

            }]}>Capturing your current location...</Text>
            <View style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 20
            }}>



              <View style={styles.dot} />
              <View style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: '#91bcf1',
                marginRight: 10,
              }} /><View style={styles.dot} />
            </View>
          </View>

        </View>
      )}

      {/* Verify identity */}
      {
        !showSuccess &&
        !locationShowSuccess &&
        indentityShowSuccess && (

          <View style={styles.successContainer}>

            <Image
              source={require('../images/facemodel.png')} // your icon only
              style={{
                width: 115, height: 115,
                marginTop: -20,
                // marginLeft: 'auto'
              }}

            />


            <Text style={styles.successTitle1}>Verifying Identity</Text>
            <View style={styles.locationPill1}>

              <Text style={{
                color: '#94A3B8E5',
                opacity: 0.8,
                fontSize: 16,
              }}>Matching face with records...</Text>

            </View>
            <View style={[styles.locationPill2, {
              marginTop: 10
            }]}>

              <Text style={[styles.locationText, {
                color: '#94A3B8E5',
              }]}>Location</Text>
              <Text style={{
                color: Colors.white,
                opacity: 0.8,
                fontSize: 14,
                marginLeft: 5
              }}>Infosys Campus - Block A</Text>


            </View>
          </View>
        )}

      {/* Outsite */}
      {
        !showSuccess &&
        !locationShowSuccess &&
        !indentityShowSuccess &&
        OutsitehowSuccess &&
        <View style={styles.outsideWrapper}>


          <View style={styles.alertBox}>
            <Image
              source={require('../images/outs.png')} // use your icon
              style={styles.alertIcon}
            />
          </View>

          <Text style={styles.outsideTitle}>Outside Site Range</Text>


          <Text style={styles.outsideDesc}>
            You are <Text style={styles.distanceHighlight}>2.3 km away</Text> from
          </Text>

          <Text style={styles.outsideSub}>
            Infosys Campus — Block A
          </Text>

          <View style={styles.warningCard}>
            <Image
              source={require('../images/lock3.png')} // your icon only
              style={{
                width: 15, height: 15, marginRight: 5, marginTop: 2
              }}
              tintColor={"#F87171"}
            />
            <Text style={styles.warningText}>
              Check-in is <Text style={{ fontWeight: '700' }}>blocked</Text>. You must be within your assigned site boundary to proceed. Please move to the site and try again.
            </Text>
          </View>


          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}

            style={styles.goButton}>
            <Text style={styles.goButtonText}>Go to Site</Text>
          </TouchableOpacity>

        </View>
      }



      {/* CAMERA SCAN BOX */}

      {!showSuccess && !locationShowSuccess &&

        !indentityShowSuccess &&
        !OutsitehowSuccess &&

        <>
          <View style={styles.scanContainer}>
            <View style={[styles.outerBox, {
              borderColor: 'rgba(255,255,255,0.15)',
            }]}>
              <View style={[styles.innerBox, {
                borderColor: "#60A5FA",

              }]}>
                <Camera
                  ref={cameraRef}
                  style={StyleSheet.absoluteFill}
                  device={device}
                  isActive={true}
                  photo={true}
                  enableZoomGesture={false}
                // frameProcessor={frameProcessor}
                // frameProcessorFps={15}
                />

                {/* CORNERS */}
                <View style={[styles.corner, styles.topLeft,
                {
                  borderColor: "#60A5FA",

                }
                ]} />
                <View style={[styles.corner, styles.topRight, {
                  borderColor: "#60A5FA",

                }]} />
                <View style={[styles.corner, styles.bottomLeft, {
                  borderColor: "#60A5FA",

                }]} />
                <View style={[styles.corner, styles.bottomRight, {
                  borderColor: "#60A5FA",

                }]} />

                {/* Face detection indicator */}
                {faceMessage === '✓ Face detected! Capturing...' && (
                  <View style={styles.faceIndicatorSuccess} />
                )}
              </View>
            </View>
          </View>

          {/* STATUS MESSAGE */}
          <View style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center"
          }}>
            <View style={{
              width: 8,
              height: 10,
              // borderRadius: 5,
              backgroundColor: '#60A5FA',
              marginRight: 10,
              marginTop: 21,

            }} />

            <Text style={[
              styles.detecting,
              faceMessage === '✓ Face detected! Capturing...' && styles.successTextStyle
            ]}>
              {faceMessage}
            </Text>
          </View>


          {/* PROGRESS */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${(capturedImages.length / 4) * 100}%`,
                  },
                ]}
              />
            </View>

            <View style={styles.progressRow}>
              <Text style={styles.progressText}>
                {/* {capturedImages.length === 4
                  ? 'Complete! Redirecting...'
                  : isCapturing
                    ? `Capturing ${capturedImages.length}/4 photos`
                    : 'Face Scan'} */}
                Face Scan
              </Text>
              <Text style={styles.progressText}>
                {Math.floor((capturedImages.length / 4) * 100)}%
              </Text>
            </View>
          </View>

          {/* INSTRUCTION */}
          <Text style={styles.instruction}>
            {/* {capturedImages.length < 4
              ? 'Position your face within the oval. Ensure good lighting.'
              : 'Processing your check-in...'} */}
            Position your face within the oval. Ensure good lighting.
          </Text>
        </>
      }

    </SafeAreaView>
  );
};

export default FaceCheckIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginTop: 10
  },

  title: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '700',
  },

  subtitle: {
    color: Colors.white,
    opacity: 0.6,
    marginTop: 4,
  },

  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeText: {
    color: Colors.white,
    fontSize: 18,
  },

  scanContainer: {
    alignItems: 'center',
    marginTop: 60,
  },

  outerBox: {
    width: 320,
    height: 500,
    borderWidth: 1,

    padding: 10,
  },

  innerBox: {
    flex: 1,
    borderWidth: 3,
    overflow: 'hidden',
    position: 'relative',
  },

  corner: {
    position: 'absolute',
    width: 22,
    height: 22,
    zIndex: 10,
  },

  topLeft: {
    top: 10,
    left: 10,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },

  topRight: {
    top: 10,
    right: 10,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },

  bottomLeft: {
    bottom: 10,
    left: 10,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },

  bottomRight: {
    bottom: 10,
    right: 10,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },

  faceIndicatorSuccess: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    height: 4,
    backgroundColor: '#4CAF50',
    borderRadius: 2,
  },

  detecting: {
    color: "#94A3B8E5",
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    fontWeight: '500',
  },

  successTextStyle: {
    color: '#4CAF50',
  },

  progressContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },

  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
  },

  progressFill: {
    height: '100%',
    backgroundColor: "#60A5FA",
    borderRadius: 2,
  },

  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  progressText: {
    color: Colors.white,
    opacity: 0.7,
    fontSize: 13,
  },

  instruction: {
    textAlign: 'center',
    color: Colors.white,
    opacity: 0.6,
    marginTop: 30,
    paddingHorizontal: 40,
    fontSize: 12,
  },

  successOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },

  successText: {
    color: '#4CAF50',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  successSubtext: {
    color: Colors.white,
    fontSize: 16,
  },





  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  circleOuter: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: 'rgba(52, 211, 153, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 30,
  },

  circleInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#34D399',
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkIcon: {
    color: '#34D399',
    fontSize: 32,
    fontWeight: 'bold',
  },

  successTitle: {
    color: '#34D399',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    marginTop: 15
  },
  successTitle1: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    marginTop: 15
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
  },

  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },

  locationPill2: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderColor: "#FFFFFF14",
    borderWidth: 2
  },


  locationIcon: {
    marginRight: 6,
    fontSize: 14,
  },

  locationText: {
    opacity: 0.8,
    fontSize: 14,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#60A5FA',
    marginRight: 10,
  },
  outsideWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  alertBox: {
    width: 110,
    height: 110,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 82, 82, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 82, 82, 0.05)',
    marginBottom: 25,
  },

  alertIcon: {
    width: 50,
    height: 50,
    // tintColor: '#FF6B6B',
  },

  outsideTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FF6B6B',
    marginBottom: 10,
  },

  outsideDesc: {
    color: '#94A3B8',
    fontSize: 14,
  },

  distanceHighlight: {
    color: '#FACC15',
    fontWeight: '700',
  },

  outsideSub: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 4,
    marginBottom: 20,
  },

  warningCard: {
    borderWidth: 1,
    borderColor: 'rgba(255, 82, 82, 0.4)',
    borderRadius: 14,
    padding: 16,
    backgroundColor: 'rgba(255, 82, 82, 0.08)',
    marginBottom: 25,
    flexDirection: "row"
  },

  warningText: {
    color: '#FBBF24',
    fontSize: 14,
    lineHeight: 20,
  },

  goButton: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  goButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
