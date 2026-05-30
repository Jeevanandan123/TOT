import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  TouchableOpacity, PermissionsAndroid, Platform,
  Alert, Dimensions, Image
} from 'react-native';
import { Camera, useCameraDevice, useFrameProcessor } from 'react-native-vision-camera';
import { useFaceDetector } from 'react-native-vision-camera-face-detector';
import { Worklets } from 'react-native-worklets-core';
import RNFS from 'react-native-fs';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Geolocation from 'react-native-geolocation-service';
import { Colors } from '../assets/colors';
import reverseGeoCodeService from '../config/reverseGeoCodeService';


const { width, height } = Dimensions.get('window');

const FaceCheckIn = ({ navigation }) => {
  const device = useCameraDevice('front');
  const cameraRef = useRef(null);

  const [isReady, setIsReady] = useState(false);
  const [capturedImages, setCapturedImages] = useState([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [faceMessage, setFaceMessage] = useState('Preparing camera...');
  const [faceState, setFaceState] = useState('none'); // 'none' | 'detected' | 'aligned'
  const [captureCount, setCaptureCount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [locationShowSuccess, setlocationShowSuccess] = useState(false);
  const [indentityShowSuccess, setindentityShowSuccess] = useState(false);
  const [OutsitehowSuccess, setOutsitehowSuccess] = useState(false);
  const [empId, setEmpId] = useState(null);
const [currentAddress, setCurrentAddress] = useState('');

  // ── Refs ───────────────────────────────────────────────────────
  const isCapturingRef = useRef(false);
  const faceAlignedRef = useRef(false);       // true only when face is perfectly aligned
  const captureCountRef = useRef(0);
  const navigationTriggeredRef = useRef(false);
  const savedPhotosRef = useRef([]);

  // Worklet throttle — only for frame rate limiting, NOT state dedup
  const lastFrameTimeRef = useRef(0);

  // ─── Load empId ───────────────────────────────────────────────
  useEffect(() => {
    AsyncStorage.getItem('@empId').then(id => setEmpId(id));
  }, []);

  // ─── Permissions ──────────────────────────────────────────────
  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    try {
      // Camera
      let cameraGranted = false;
      if (Platform.OS === 'ios') {
        const p = await Camera.requestCameraPermission();
        cameraGranted = p === 'granted';
      } else {
        const p = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
        cameraGranted = p === PermissionsAndroid.RESULTS.GRANTED;
      }
      if (!cameraGranted) {
        Alert.alert('Permission Denied', 'Camera permission required');
        return;
      }

      // Gallery
      if (Platform.OS === 'android') {
        if (Platform.Version >= 33) {
          await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
        } else {
          await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
        }
      }

      // Location
      let locationGranted = false;
      if (Platform.OS === 'ios') {
        const p = await Geolocation.requestAuthorization('whenInUse');
        locationGranted = p === 'granted';
      } else {
        const p = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
        locationGranted = p === PermissionsAndroid.RESULTS.GRANTED;
      }
      if (!locationGranted) {
        Alert.alert('Permission Denied', 'Location permission required');
        return;
      }

      // Create save directory
      const saveDir = `${RNFS.DocumentDirectoryPath}/FaceCaptures`;
      if (!(await RNFS.exists(saveDir))) await RNFS.mkdir(saveDir);

      setIsReady(true);
    } catch (err) {
      console.log('Permission error:', err);
    }
  };

  // ─── Face Detector ────────────────────────────────────────────
  const { detectFaces } = useFaceDetector({
    performanceMode: 'accurate',
    landmarkMode: 'none',
    contourMode: 'none',
    classificationMode: 'none',
    minFaceSize: 0.15,
    trackingEnabled: true,
  });

  // ─── Alignment Check ──────────────────────────────────────────
  // Must return true ONLY when face is clearly centered and large enough
  const checkAlignment = (face) => {
    'worklet';
    const { bounds } = face;

    const faceCX = bounds.x + bounds.width / 2;
    const faceCY = bounds.y + bounds.height / 2;

    // Center zone — face center must be within this area
    const zonePadX = width * 0.22;
    const zonePadY = height * 0.22;
    const frameCX = width / 2;
    const frameCY = height / 2;

    const isCentered =
      Math.abs(faceCX - frameCX) < zonePadX &&
      Math.abs(faceCY - frameCY) < zonePadY;

    // Face must fill at least 20% of screen width
    const isBigEnough = bounds.width > width * 0.20;

    // Face must not be too close (max 90% of screen width)
    const isNotTooClose = bounds.width < width * 0.90;

    return isCentered && isBigEnough && isNotTooClose;
  };

  // ─── Worklet → JS callbacks ───────────────────────────────────
  // No dedup guard here — let every aligned frame update the ref
  const onFaceAligned = Worklets.createRunOnJS(() => {
    if (navigationTriggeredRef.current) return;

    // Always update the live alignment ref
    faceAlignedRef.current = true;

    setFaceState('aligned');
    setFaceMessage('✓ Face aligned! Hold still...');

    // Only trigger capture if not already running
    if (!isCapturingRef.current) {
      startCapture();
    }
  });

  const onFaceDetected = Worklets.createRunOnJS(() => {
    if (navigationTriggeredRef.current) return;

    faceAlignedRef.current = false; // face present but NOT aligned

    setFaceState('detected');
    setFaceMessage('Align your face for taking picture');
  });

  const onNoFace = Worklets.createRunOnJS(() => {
    if (navigationTriggeredRef.current) return;

    faceAlignedRef.current = false; // no face at all

    setFaceState('none');
    setFaceMessage(' Align your face for taking picture');
  });

  // ─── Frame Processor ──────────────────────────────────────────
  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';
    if (navigationTriggeredRef.current) return;

    // Throttle frames — process every 350ms max
    const now = Date.now();
    if (now - lastFrameTimeRef.current < 350) return;
    lastFrameTimeRef.current = now;

    try {
      const faces = detectFaces(frame);

      if (!faces || faces.length === 0) {
        onNoFace();
        return;
      }

      // Check if face is properly aligned
      const aligned = checkAlignment(faces[0]);

      if (aligned) {
        onFaceAligned();  // ✅ aligned → can capture
      } else {
        onFaceDetected(); //  face found but not aligned
      }
    } catch (_) {
      // ignore frame errors silently
    }
  }, [detectFaces]);

  // ─── Save to Documents + Gallery ─────────────────────────────
  const savePhoto = async (photoPath, index) => {
    try {
      const saveDir = `${RNFS.DocumentDirectoryPath}/FaceCaptures`;
      const fileName = `face_${Date.now()}_${index + 1}.jpg`;
      const destPath = `${saveDir}/${fileName}`;

      // strip file:// for RNFS
      const src = photoPath.startsWith('file://')
        ? photoPath.replace('file://', '')
        : photoPath;

      // Save to documents
      await RNFS.copyFile(src, destPath);
      console.log(`✅ Saved to documents: ${destPath}`);

      // Save to gallery (file:// prefix required)
      try {
        await CameraRoll.saveAsset(`file://${destPath}`, {
          type: 'photo',
          album: 'FaceCaptures',
        });
        console.log(`🖼️ Saved to gallery`);
      } catch (e) {
        console.warn('Gallery save failed (non-critical):', e.message);
      }

      return destPath;
    } catch (e) {
      console.log('❌ Save error:', e);
      return null;
    }
  };

  // ─── Main Capture Function ────────────────────────────────────
  const startCapture = useCallback(async () => {
    // Hard guard — never double trigger
    if (isCapturingRef.current) return;
    if (!cameraRef.current) return;

    // ── CRITICAL: verify face is STILL aligned before starting ──
    // faceAlignedRef must be true right now
    if (!faceAlignedRef.current) {
      console.log('⛔ Face not aligned at capture start — aborting');
      return;
    }

    console.log('🚀 Face aligned — starting capture');
    isCapturingRef.current = true;
    setIsCapturing(true);
    captureCountRef.current = 0;
    setCaptureCount(0);
    savedPhotosRef.current = [];

    // Brief stabilization delay after face detected
    await new Promise(res => setTimeout(res, 400));

    for (let i = 0; i < 4; i++) {
      if (navigationTriggeredRef.current) break;

      // ── Before EVERY photo: wait until face is aligned ────────
      // If face is not aligned, pause and show message
      if (!faceAlignedRef.current) {
        console.log(`⏸️ Photo ${i + 1}: waiting for face alignment...`);
        setFaceMessage(' Align your face for taking picture');
        setFaceState('detected');

        const aligned = await waitForFaceAlignment(6000);

        if (!aligned) {
          // Gave up waiting — full reset
          console.log('Timed out waiting for face — resetting');
          resetCapture();
          return;
        }

        // Face came back
        setFaceMessage('✓ Face back! Continuing...');
        await new Promise(res => setTimeout(res, 300));
      }

      // ── Take photo with retries ───────────────────────────────
      let saved = null;
      for (let attempt = 1; attempt <= 3; attempt++) {
        // Check face still aligned before each attempt
        if (!faceAlignedRef.current) {
          console.log(`⛔ Face lost before attempt ${attempt}`);
          break;
        }

        try {
          console.log(`Photo ${i + 1}/4 — attempt ${attempt}`);
          setFaceMessage(` Capturing ${i + 1} of 4...`);

          const photo = await cameraRef.current.takePhoto({
            qualityPrioritization: 'balanced',
            flash: 'off',
            enableShutterSound: false,
          });

          if (!photo?.path) throw new Error('No photo path');

          saved = await savePhoto(photo.path, i);
          if (saved) break; // success

        } catch (e) {
          console.log(`❌ Attempt ${attempt} failed:`, e.message);
          await new Promise(res => setTimeout(res, 500));
        }
      }

      if (!saved) {
        // All 3 attempts failed — reset entirely
        console.log(`❌ Photo ${i + 1} failed — resetting`);
        resetCapture();
        return;
      }

      savedPhotosRef.current.push(saved);
      captureCountRef.current = i + 1;
      setCaptureCount(i + 1);
      setCapturedImages(prev => [...prev, { path: saved }]);

      // ── Gap between photos ────────────────────────────────────
      if (i < 3) {
        await new Promise(res => setTimeout(res, 700));
      }
    }

    // ── Done ──────────────────────────────────────────────────
    if (savedPhotosRef.current.length === 4 && !navigationTriggeredRef.current) {
      console.log('🎉 All 4 photos done:', savedPhotosRef.current);
      navigationTriggeredRef.current = true;
      isCapturingRef.current = false;
      setIsCapturing(false);
      setFaceMessage('✅ Capture complete!');
      setlocationShowSuccess(true);

      setTimeout(() => handleCheckInAndNavigate(savedPhotosRef.current), 1500);
    }
  }, []);

  // ─── Wait for face alignment helper ──────────────────────────
  // Polls faceAlignedRef every 150ms up to maxMs
  const waitForFaceAlignment = (maxMs) => {
    return new Promise((resolve) => {
      let elapsed = 0;
      const interval = setInterval(() => {
        if (faceAlignedRef.current) {
          clearInterval(interval);
          resolve(true);
        } else {
          elapsed += 150;
          if (elapsed >= maxMs) {
            clearInterval(interval);
            resolve(false);
          }
        }
      }, 150);
    });
  };

  // ─── Reset ────────────────────────────────────────────────────
  const resetCapture = () => {
    isCapturingRef.current = false;
    faceAlignedRef.current = false;
    captureCountRef.current = 0;
    savedPhotosRef.current = [];
    setIsCapturing(false);
    setCaptureCount(0);
    setCapturedImages([]);
    setFaceState('none');
    setFaceMessage(' Align your face for taking picture');
  };

  // ─── Check-In & Navigate ──────────────────────────────────────
  // const handleCheckInAndNavigate = async (images) => {
  //    setShowSuccess(false);
  //   Geolocation.getCurrentPosition(
  //     position => {
  //       console.log('📍 Location:', position.coords);
  //       try {
  //              const response =
  //                 reverseGeoCodeService.fetchLocations(
  //                  latitude,
  //                  longitude
  //                );
       
  //              console.log(
  //                'REVERSE GEO RESPONSE --->',
  //                response
  //              );
       
             
  //              if (
  //        response?.results &&
  //        response.results.length > 0
  //      ) {
       
  //        const addressComponents =
  //          response.results[0].address_components;
       
  //        const getAddressPart = (types) => {
  //          const component = addressComponents.find(item =>
  //            types.some(type => item.types.includes(type))
  //          );
       
  //          return component?.long_name || '';
  //        };
       
  //        const street =
  //          getAddressPart(['route']) ||
  //          getAddressPart([
  //            'sublocality',
  //            'sublocality_level_1',
  //          ]);
       
  //        const city =
  //          getAddressPart(['locality']) ||
  //          getAddressPart([
  //            'administrative_area_level_2',
  //          ]);
       
  //        const district =
  //          getAddressPart([
  //            'administrative_area_level_3',
  //          ]);
       
  //        const state =
  //          getAddressPart([
  //            'administrative_area_level_1',
  //          ]);
       
  //        const region =
  //          getAddressPart(['country']);
       
  //        const formattedAddress = [
  //          // street,
  //          city,
  //         //  district,
  //          state,
  //          // region,
  //        ]
  //          .filter(Boolean)
  //          .join(', ');
  //      console.log("formated address------>",formattedAddress)
  //        setCurrentAddress(formattedAddress);
  //      }
  //            } catch (error) {
  //              console.log(
  //                'ADDRESS ERROR --->',
  //                error
  //              );
  //            }

  //       setlocationShowSuccess(false);

  //       if (empId === 'WXXM001') {
  //         setShowSuccess(true);
  //         setTimeout(() => navigation.goBack(), 2000);
  //       } else {
  //         if (empId === 'WXXM003' || empId === 'WXXM002') {
  //           setindentityShowSuccess(true);
  //         } else {
  //           setShowSuccess(true);
  //         }
  //         setTimeout(() => {
  //           setindentityShowSuccess(false);
  //           setShowSuccess(true);
  //           setTimeout(() => {
  //             setShowSuccess(false);
  //             if (empId === 'WXXM003' || empId === 'WXXM002') setOutsitehowSuccess(true);
  //             setTimeout(() => navigation.goBack(), 2000);
  //           }, 2500);
  //         }, 2000);
  //       }
  //     },
  //     error => console.log('❌ Location error:', error),
  //     { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
  //   );
  // };
  const handleCheckInAndNavigate = async (images) => {
  try {
    // Hide camera immediately
    setlocationShowSuccess(true);
    setShowSuccess(false);
    setindentityShowSuccess(false);
    setOutsitehowSuccess(false);

    Geolocation.getCurrentPosition(
      async (position) => {
        console.log('📍 Location:', position.coords);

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

          if (
            response?.results &&
            response.results.length > 0
          ) {

            const addressComponents =
              response.results[0].address_components;

            const getAddressPart = (types) => {
              const component =
                addressComponents.find(item =>
                  types.some(type =>
                    item.types.includes(type)
                  )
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
              // district,
              state,
              // region,
            ]
              .filter(Boolean)
              .join(', ');

            console.log(
              'formattedAddress --->',
              formattedAddress
            );

            // SET ADDRESS
            setCurrentAddress(formattedAddress);
          }

        } catch (error) {
          console.log(
            'ADDRESS ERROR --->',
            error
          );
        }

        // Hide loading
        setlocationShowSuccess(false);

        // SHOW SUCCESS SCREEN
        setShowSuccess(true);

        // Navigate back after showing address
        setTimeout(() => {
          navigation.goBack();
        }, 3000);
      },

      (error) => {
        console.log(
          '❌ Location error:',
          error
        );

        setlocationShowSuccess(false);

        Alert.alert(
          'Location Error',
          'Unable to fetch location'
        );
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );

  } catch (error) {
    console.log(
      'handleCheckInAndNavigate Error --->',
      error
    );
  }
};

  // ─── UI ───────────────────────────────────────────────────────
  const boxBorderColor =
    faceState === 'aligned' ? '#4CAF50' :
    faceState === 'detected' ? '#FFD700' :
    '#60A5FA';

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
          onPress={() =>
            Alert.alert('Exit', 'Are you sure you want to exit?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Exit', onPress: () => navigation.goBack() },
            ])
          }
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* SUCCESS */}
      {showSuccess && (
        <View style={styles.successContainer}>
          <Image source={require('../images/cin.png')} style={{ width: 115, height: 115, marginTop: -20 }} />
          {empId === 'WXXM001' && <Text style={styles.successTitle}>Checked In!</Text>}
          {(empId === 'WXXM003' || empId === 'WXXM002') && (
            <>
              <Text style={{ color: '#34D399', fontSize: 14, fontWeight: '700', marginTop: 10 }}>Within Site Geo-Fence</Text>
              <Text style={{ color: Colors.white, fontSize: 14, fontWeight: '700', marginTop: 15, marginBottom: 15 }}>Infosys Campus - Block A</Text>
            </>
          )}
          {empId === 'WXXM001' && (
            <Text style={styles.timeText}>
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          )}
          {(empId === 'WXXM003' || empId === 'WXXM002') && (
            <>
              <View style={[styles.locationPill, { backgroundColor: '#34D3994D', borderColor: '#1bdda026', borderWidth: 1 }]}>
                <Image source={require('../images/Icon-3.png')} style={{ width: 20, height: 20, marginRight: 5 }} tintColor="#34D399" />
                <Text style={[styles.locationText, { color: '#34D399', fontWeight: '600' }]}>18 m from site centre</Text>
              </View>
              <Text style={[styles.locationText, { color: Colors.grey, marginTop: 10 }]}>Recording Attendance...</Text>
            </>
          )}
          {empId === 'WXXM001' && (
            <View style={[styles.locationPill, { backgroundColor: 'rgba(255,255,255,0.08)' }]}>
              <Image source={require('../images/Icon-3.png')} style={{ width: 20, height: 20, marginRight: 5 }} />
              <Text style={[styles.locationText, { color: '#94A3B8E5' }]}>
                  {currentAddress}
                </Text>
            </View>
          )}
        </View>
      )}

      {/* LOCATION */}
      {!showSuccess && locationShowSuccess && (
        <View style={styles.successContainer}>
          <Image source={require('../images/getlocation.png')} style={{ width: 115, height: 115, marginTop: -20 }} />
          <Text style={styles.successTitle1}>Getting Location</Text>
          <View style={styles.locationPill1}>
            <Text style={[styles.locationText, { color: '#94A3B8E5' }]}>Capturing your current location...</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
              <View style={styles.dot} />
              <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#91bcf1', marginRight: 10 }} />
              <View style={styles.dot} />
            </View>
          </View>
        </View>
      )}

      {/* VERIFY IDENTITY */}
      {!showSuccess && !locationShowSuccess && indentityShowSuccess && (
        <View style={styles.successContainer}>
          <Image source={require('../images/facemodel.png')} style={{ width: 115, height: 115, marginTop: -20 }} />
          <Text style={styles.successTitle1}>Verifying Identity</Text>
          <View style={styles.locationPill1}>
            <Text style={{ color: '#94A3B8E5', opacity: 0.8, fontSize: 16 }}>Matching face with records...</Text>
          </View>
          <View style={[styles.locationPill2, { marginTop: 10 }]}>
            <Text style={[styles.locationText, { color: '#94A3B8E5' }]}>Location</Text>
            <Text style={{ color: Colors.white, opacity: 0.8, fontSize: 14, marginLeft: 5 }}>Infosys Campus - Block A</Text>
          </View>
        </View>
      )}

      {/* OUTSIDE */}
      {!showSuccess && !locationShowSuccess && !indentityShowSuccess && OutsitehowSuccess && (
        <View style={styles.outsideWrapper}>
          <View style={styles.alertBox}>
            <Image source={require('../images/outs.png')} style={styles.alertIcon} />
          </View>
          <Text style={styles.outsideTitle}>Outside Site Range</Text>
          <Text style={styles.outsideDesc}>You are <Text style={styles.distanceHighlight}>2.3 km away</Text> from</Text>
          <Text style={styles.outsideSub}>Infosys Campus — Block A</Text>
          <View style={styles.warningCard}>
            <Image source={require('../images/lock3.png')} style={{ width: 15, height: 15, marginRight: 5, marginTop: 2 }} tintColor="#F87171" />
            <Text style={styles.warningText}>Check-in is <Text style={{ fontWeight: '700' }}>blocked</Text>. Move to site and try again.</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goButton}>
            <Text style={styles.goButtonText}>Go to Site</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* CAMERA BOX */}
      {!showSuccess && !locationShowSuccess && !indentityShowSuccess && !OutsitehowSuccess && (
        <>
          <View style={styles.scanContainer}>
            <View style={[styles.outerBox, { borderColor: 'rgba(255,255,255,0.15)' }]}>
              <View style={[styles.innerBox, { borderColor: boxBorderColor }]}>
                <Camera
                  ref={cameraRef}
                  style={StyleSheet.absoluteFill}
                  device={device}
                  isActive={true}
                  photo={true}
                  enableZoomGesture={false}
                  frameProcessor={frameProcessor}
                  onError={e => console.log('Camera error:', e)}
                />

                {/* CORNERS */}
                {['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map(pos => (
                  <View key={pos} style={[styles.corner, styles[pos], { borderColor: boxBorderColor }]} />
                ))}

                {/* DOTS */}
                {isCapturing && (
                  <View style={styles.dotsInsideBox}>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <View
                        key={i}
                        style={[
                          styles.captureDot,
                          i < captureCount ? styles.captureDotFilled : styles.captureDotEmpty,
                        ]}
                      />
                    ))}
                  </View>
                )}
              </View>
            </View>
          </View>

          {/* STATUS */}
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
            <View style={{
              width: 8, height: 10,
              backgroundColor: boxBorderColor,
              marginRight: 10, marginTop: 21,
            }} />
            <Text style={[
              styles.detecting,
              faceState === 'aligned' && styles.successTextStyle,
              faceState === 'detected' && styles.warningTextStyle,
            ]}>
              {faceMessage}
            </Text>
          </View>

          {/* PROGRESS */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(captureCount / 4) * 100}%` }]} />
            </View>
            <View style={styles.progressRow}>
              <Text style={styles.progressText}>Face Scan</Text>
              <Text style={styles.progressText}>{Math.floor((captureCount / 4) * 100)}%</Text>
            </View>
          </View>

          {/* INSTRUCTION */}
          <Text style={styles.instruction}>
            {faceState === 'aligned'
              ? 'Hold still! Capturing your photos...'
              : 'Center your face in the box. Ensure good lighting.'}
          </Text>
        </>
      )}
    </SafeAreaView>
  );
};

export default FaceCheckIn;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.primary },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, marginTop: 10 },
  title: { color: Colors.white, fontSize: 22, fontWeight: '700' },
  subtitle: { color: Colors.white, opacity: 0.6, marginTop: 4 },
  closeBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  closeText: { color: Colors.white, fontSize: 18 },
  scanContainer: { alignItems: 'center', marginTop: 60 },
  outerBox: { width: 320, height: 500, borderWidth: 1, padding: 10 },
  innerBox: { flex: 1, borderWidth: 3, overflow: 'hidden', position: 'relative' },
  corner: { position: 'absolute', width: 22, height: 22, zIndex: 10 },
  topLeft: { top: 10, left: 10, borderTopWidth: 2, borderLeftWidth: 2 },
  topRight: { top: 10, right: 10, borderTopWidth: 2, borderRightWidth: 2 },
  bottomLeft: { bottom: 10, left: 10, borderBottomWidth: 2, borderLeftWidth: 2 },
  bottomRight: { bottom: 10, right: 10, borderBottomWidth: 2, borderRightWidth: 2 },
  detecting: { color: '#94A3B8E5', textAlign: 'center', marginTop: 20, fontSize: 16, fontWeight: '500' },
  successTextStyle: { color: '#4CAF50' },
  warningTextStyle: { color: '#FFD700' },
  progressContainer: { marginTop: 20, paddingHorizontal: 20 },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2 },
  progressFill: { height: '100%', backgroundColor: '#60A5FA', borderRadius: 2 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  progressText: { color: Colors.white, opacity: 0.7, fontSize: 13 },
  instruction: { textAlign: 'center', color: Colors.white, opacity: 0.6, marginTop: 30, paddingHorizontal: 40, fontSize: 12 },
  successContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  successTitle: { color: '#34D399', fontSize: 20, fontWeight: '700', marginBottom: 10, marginTop: 15 },
  successTitle1: { color: Colors.white, fontSize: 20, fontWeight: '700', marginBottom: 10, marginTop: 15 },
  timeText: { color: '#FFFFFF', fontSize: 32, fontWeight: '700', marginBottom: 20 },
  locationPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  locationPill1: { flexDirection: 'column', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  locationPill2: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.08)', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, borderColor: '#FFFFFF14', borderWidth: 2 },
  locationText: { opacity: 0.8, fontSize: 14 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#60A5FA', marginRight: 10 },
  dotsInsideBox: { position: 'absolute', bottom: 16, flexDirection: 'row', alignSelf: 'center', gap: 8 },
  captureDot: { width: 14, height: 14, borderRadius: 7 },
  captureDotEmpty: { backgroundColor: 'rgba(255,255,255,0.25)' },
  captureDotFilled: { backgroundColor: '#4CAF50' },
  outsideWrapper: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  alertBox: { width: 110, height: 110, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,82,82,0.5)', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,82,82,0.05)', marginBottom: 25 },
  alertIcon: { width: 50, height: 50 },
  outsideTitle: { fontSize: 22, fontWeight: '700', color: '#FF6B6B', marginBottom: 10 },
  outsideDesc: { color: '#94A3B8', fontSize: 14 },
  distanceHighlight: { color: '#FACC15', fontWeight: '700' },
  outsideSub: { color: '#FFFFFF', fontSize: 15, fontWeight: '600', marginTop: 4, marginBottom: 20 },
  warningCard: { borderWidth: 1, borderColor: 'rgba(255,82,82,0.4)', borderRadius: 14, padding: 16, backgroundColor: 'rgba(255,82,82,0.08)', marginBottom: 25, flexDirection: 'row' },
  warningText: { color: '#FBBF24', fontSize: 14, lineHeight: 20 },
  goButton: { width: '100%', backgroundColor: 'rgba(255,255,255,0.08)', paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  goButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});