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
} from 'react-native';
import { Camera, useCameraDevice, useFrameProcessor } from 'react-native-vision-camera';
import { useFaceDetector } from 'react-native-vision-camera-face-detector';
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
  const [faceMessage, setFaceMessage] = useState('Detecting Face...');
  const [showSuccess, setShowSuccess] = useState(false);

  const isCapturingRef = useRef(false);
  const captureIntervalRef = useRef(null);
  const captureCountRef = useRef(0);
  const navigationTriggeredRef = useRef(false);

  // Initialize face detector
  const faceDetectorOptions = useRef({
    performanceMode: 'accurate',
    classificationMode: 'none',
    contourMode: 'none',
    windowWidth: width,
    windowHeight: height,
  }).current;

  const { detectFaces } = useFaceDetector(faceDetectorOptions);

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
  const checkFaceAlignment = (bounds) => {
    try {
      const box = bounds;
      
      // Calculate face position
      const faceCenterX = box.x + box.width / 2;
      const faceCenterY = box.y + box.height / 2;
      
      // Box boundaries (260x260 box at center)
      const boxLeft = (width - 260) / 2;
      const boxTop = (height - 260) / 2 + 60;
      const boxRight = boxLeft + 260;
      const boxBottom = boxTop + 260;
      
      // Check if face is within the scan box
      const isInBox = 
        faceCenterX > boxLeft && 
        faceCenterX < boxRight && 
        faceCenterY > boxTop && 
        faceCenterY < boxBottom;
      
      // Check face size
      const faceArea = box.width * box.height;
      const boxArea = 260 * 260;
      const sizeRatio = faceArea / boxArea;
      const isSizeValid = sizeRatio > 0.2 && sizeRatio < 0.7;
      
      if (!isInBox) {
        return { valid: false, message: 'Move face to center of box' };
      }
      
      if (!isSizeValid) {
        if (sizeRatio <= 0.2) {
          return { valid: false, message: 'Move closer to camera' };
        } else {
          return { valid: false, message: 'Move farther from camera' };
        }
      }
      
      return { valid: true, message: '✓ Face detected! Capturing...' };
    } catch (error) {
      console.error('Alignment check error:', error);
      return { valid: false, message: 'Detection error' };
    }
  };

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
            setShowSuccess(true);
            
            // Stop capturing
            if (captureIntervalRef.current) {
              clearInterval(captureIntervalRef.current);
              captureIntervalRef.current = null;
            }
            
            // Get location and navigate
            setTimeout(() => {
              handleCheckInAndNavigate(newImages);
            }, 1000);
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
        
        // Navigate to HomeScreen with data
        navigation.replace('HomeScreen', { 
          // checkInData: checkInData,
          // checkInComplete: true 
        });
      },
      error => {
        console.log('❌ Location error:', error);
        // Navigate even without location
        navigation.replace('HomeScreen', { 
          // images: images.map(img => img.path),
          // checkInComplete: true,
          // locationError: true
        });
      },
      { 
        enableHighAccuracy: true, 
        timeout: 15000, 
        maximumAge: 10000,
      }
    );
  };

  // AUTO CAPTURE 4 IMAGES WHEN FACE IS DETECTED
  useEffect(() => {
    // Clear existing interval
    if (captureIntervalRef.current) {
      clearInterval(captureIntervalRef.current);
      captureIntervalRef.current = null;
    }

    // Start capturing when face is detected and we haven't taken 4 photos yet
    if (
      faceMessage === '✓ Face detected! Capturing...' && 
      capturedImages.length < 4 && 
      !isCapturingRef.current &&
      !navigationTriggeredRef.current
    ) {
      console.log('✅ Face detected! Starting capture sequence...');
      isCapturingRef.current = true;
      setIsCapturing(true);
      
      // Small delay before first capture
      setTimeout(async () => {
        if (!navigationTriggeredRef.current) {
          await takePhoto();
          
          // Set interval for remaining photos
          if (capturedImages.length < 4 && !navigationTriggeredRef.current) {
            captureIntervalRef.current = setInterval(async () => {
              if (capturedImages.length < 4 && !navigationTriggeredRef.current) {
                await takePhoto();
                
                // If we've taken all 4 photos, stop the interval
                if (captureCountRef.current >= 4) {
                  if (captureIntervalRef.current) {
                    clearInterval(captureIntervalRef.current);
                    captureIntervalRef.current = null;
                  }
                }
              } else if (capturedImages.length >= 4) {
                if (captureIntervalRef.current) {
                  clearInterval(captureIntervalRef.current);
                  captureIntervalRef.current = null;
                }
              }
            }, 1200);
          }
        }
      }, 800);
    }

    return () => {
      if (captureIntervalRef.current) {
        clearInterval(captureIntervalRef.current);
        captureIntervalRef.current = null;
      }
    };
  }, [faceMessage, capturedImages.length]);

  // FRAME PROCESSOR FOR FACE DETECTION
  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';
    
    try {
      const faces = detectFaces(frame);
      
      if (faces && faces.length > 0 && !navigationTriggeredRef.current) {
        // Get the first face
        const face = faces[0];
        console.log('Face detected:', face);  
        
        // Create serializable bounds
        const bounds = {
          x: face.bounds.x,
          y: face.bounds.y,
          width: face.bounds.width,
          height: face.bounds.height,
        };
        
        // Check alignment
        const result = checkFaceAlignment(bounds);
        
        // Update message
        if (result.valid) {
          runOnJS(setFaceMessage)(result.message);
        } else {
          runOnJS(setFaceMessage)(result.message);
        }
      } else if (!navigationTriggeredRef.current) {
        runOnJS(setFaceMessage)('Position face in box');
      }
    } catch (error) {
      console.log('Face detection error:', error);
    }
  }, [detectFaces]);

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
        <View style={styles.successOverlay}>
          <Text style={styles.successText}>✅ Check-In Successful!</Text>
          <Text style={styles.successSubtext}>Redirecting to Home...</Text>
        </View>
      )}

      {/* CAMERA SCAN BOX */}
      <View style={styles.scanContainer}>
        <View style={styles.outerBox}>
          <View style={styles.innerBox}>
            <Camera
              ref={cameraRef}
              style={StyleSheet.absoluteFill}
              device={device}
              isActive={true}
              photo={true}
              frameProcessor={frameProcessor}
              frameProcessorFps={15}
            />

            {/* CORNERS */}
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
            
            {/* Face detection indicator */}
            {faceMessage === '✓ Face detected! Capturing...' && (
              <View style={styles.faceIndicatorSuccess} />
            )}
          </View>
        </View>
      </View>

      {/* STATUS MESSAGE */}
      <Text style={[
        styles.detecting,
        faceMessage === '✓ Face detected! Capturing...' && styles.successTextStyle
      ]}>
        {faceMessage}
      </Text>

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
            {capturedImages.length === 4 
              ? 'Complete! Redirecting...' 
              : isCapturing 
                ? `Capturing ${capturedImages.length}/4 photos` 
                : 'Face Scan'}
          </Text>
          <Text style={styles.progressText}>
            {Math.floor((capturedImages.length / 4) * 100)}%
          </Text>
        </View>
      </View>

      {/* INSTRUCTION */}
      <Text style={styles.instruction}>
        {capturedImages.length < 4
          ? 'Position your face within the oval. Ensure good lighting.'
          : 'Processing your check-in...'}
      </Text>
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
    marginTop:10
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
    width: 220,
    height: 260,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    padding: 10,
  },

  innerBox: {
    flex: 1,
    borderWidth: 3,
    borderColor: Colors.lightBlue,
    overflow: 'hidden',
    position: 'relative',
  },

  corner: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderColor: Colors.lightBlue,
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
    color: Colors.white,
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
    backgroundColor: Colors.lightBlue,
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
    fontSize: 14,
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
});