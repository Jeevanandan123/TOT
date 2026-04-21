import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Image,
    ScrollView,
    TextInput,
    Alert,
    Platform,
    KeyboardAvoidingView
} from 'react-native';
import { Colors } from '../assets/colors';
import {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';

const DeepClean = () => {
            const navigation = useNavigation();
    
    const [status, setStatus] = useState('Not Started');
const [beforeImage, setBeforeImage] = useState(null);
const [afterImage, setAfterImage] = useState(null);
const [note, setNote] = useState('');
    const renderStatus = (label) => {
        const active = status === label;

        return (
            <TouchableOpacity
                onPress={() => setStatus(label)}
                style={[
                    styles.statusBtn,
                    active && styles.statusActive,
                ]}
            >
                <Text
                    style={[
                        styles.statusText,
                        active && styles.statusTextActive,
                    ]}
                >
                    {label}
                </Text>
            </TouchableOpacity>
        );
    };
const pickImage = (type) => {
  Alert.alert(
    'Select Photo',
    'Choose option',
    [
      {
        text: 'Camera',
        onPress: () => {
          launchCamera({ mediaType: 'photo' }, (res) => {
            if (!res.didCancel && res.assets) {
              type === 'before'
                ? setBeforeImage(res.assets[0])
                : setAfterImage(res.assets[0]);
            }
          });
        },
      },
      {
        text: 'Gallery',
        onPress: () => {
          launchImageLibrary({ mediaType: 'photo' }, (res) => {
            if (!res.didCancel && res.assets) {
              type === 'before'
                ? setBeforeImage(res.assets[0])
                : setAfterImage(res.assets[0]);
            }
          });
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]
  );
};
    return (
        <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}>
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>

                {/* 🔹 HEADER */}
                {/* <View style={styles.header}>
          <TouchableOpacity>
            <Text style={{ fontSize: 18 }}>←</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Cafeteria Deep Clean</Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>Not Started</Text>
          </View>
        </View> */}
                <View style={{
                    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
                    backgroundColor: Colors.white
                }}>
                    <View style={styles.header}>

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
                                    width: 25, height: 25, marginRight: 10,
                                    marginTop: 20,
                                }}

                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={{
                                marginTop: 20,
                            }}
                            onPress={() => {
                                navigation.goBack();
                            }}>
                            <Text style={styles.title}>Cafeteria Deep Clean</Text>
                        </TouchableOpacity>


                    </View>

                    <View >
                        <View style={[styles.badge, {
                            marginTop: 20, marginRight: 20
                        }]}>
                            <Text style={styles.badgeText}>Not Started</Text>
                        </View>
                        {/* <TouchableOpacity style={styles.newBtn}

                        onPress={() => setModalVisible(true)}>
                        <Image
                            source={require('../images/send.png')} // your icon only
                            style={{
                                width: 15, height: 15, marginTop: 3, marginLeft: 3, marginRight: 3
                            }}

                        />
                        <Text style={styles.newBtnText}> New Request</Text>
                    </TouchableOpacity> */}
                    </View>
                </View>
                <View style={styles.divider} />
                {/* 🔹 CARD 1 */}
                <View style={[styles.card,{
                    marginTop:10
                }]}>
                    <Text style={styles.sectionTitle}>TASK INFORMATION</Text>

                    <View style={styles.row}>
                        <View style={styles.col}>
                            <Text style={styles.label}>SERVICE TYPE</Text>
                            <Text style={styles.value}>Deep Cleaning</Text>
                        </View>

                        <View style={styles.col}>
                            <Text style={styles.label}>AREA</Text>
                            <Text style={styles.value}>Cafeteria</Text>
                        </View>
                    </View>

                    <View style={styles.row}>
                        <View style={styles.col}>
                            <Text style={styles.label}>SUB-AREA</Text>
                            <Text style={styles.value}>Kitchen + Seating</Text>
                        </View>

                        <View style={styles.col}>
                            <Text style={styles.label}>FREQUENCY</Text>
                            <Text style={styles.value}>Weekly</Text>
                        </View>
                    </View>

                    <View style={styles.row}>
                        <View style={styles.col}>
                            <Text style={styles.label}>DUE TIME</Text>
                            <Text style={styles.value}>06:00 PM</Text>
                        </View>

                        <View style={styles.col}>
                            <Text style={styles.label}>ASSIGNED TO</Text>
                            <Text style={styles.value}>Unassigned</Text>
                        </View>
                    </View>

                    <View style={[styles.divider,{
                        marginBottom:10
                    }]} />

                    <Text style={styles.label}>DESCRIPTION</Text>
                    <Text style={styles.desc}>
                        Full deep cleaning of cafeteria including kitchen equipment, tables, and floors.
                    </Text>
                </View>

                {/* 🔹 CARD 2 */}
                <View style={[styles.card, {
                    marginTop: 10
                }]}>
                    <Text style={styles.sectionTitle}>UPDATE TASK</Text>

                    <Text style={styles.statusLabel}>Status</Text>

                    <View style={styles.statusRow}>
                        {renderStatus('Not Started')}
                        {renderStatus('In Progress')}
                        {renderStatus('Completed')}
                        {renderStatus('Overdue')}
                    </View>

                    {/* BEFORE PHOTO */}
                    <View style={{ flexDirection:"row"}}>
                    <Text style={styles.photoLabel}>Before Photo</Text>
                    <Text style={{color:"red",marginTop:12}}> *</Text>
</View>

<TouchableOpacity onPress={() => pickImage('before')}>
  <View
    style={[
      styles.uploadBox,
      beforeImage && styles.uploadedBox,
    ]}
  >
    {beforeImage ? (
      <>
        <View style={styles.successIcon}>
          {/* <Text style={{ color: '#fff' }}>✓</Text> */}
          <Image source={require('../images/crt.png')} style={{ width: 20, height: 20 }} />
        </View>
        <Text style={styles.successText}>Photo uploaded</Text>
        <Text style={styles.uploadSub}>Tap to replace</Text>
      </>
    ) : (
      <>
        <View style={styles.uploadIcon}>
          <Image source={require('../images/upload.png')} style={{ width: 17, height: 15 }} />
        </View>
        <Text style={styles.uploadTitle}>Upload Photo</Text>
        <Text style={styles.uploadSub}>Tap to choose</Text>
      </>
    )}
  </View>
</TouchableOpacity>
                    {/* <View style={styles.uploadBox}>
                        <View style={styles.uploadIcon}>
                            <Image
                                source={require('../images/upload.png')} // your icon only
                                style={{
                                    width: 17, height: 15, 
                                }}

                            />
                        </View>
                        <Text style={styles.uploadTitle}>Upload Photo</Text>
                        <Text style={styles.uploadSub}>Tap to choose from gallery</Text>
                    </View> */}

                    <Text style={styles.photoLabel}>After Photo</Text>

<TouchableOpacity onPress={() => pickImage('after')}>
  <View
    style={[
      styles.uploadBox,
      afterImage && styles.uploadedBox,
    ]}
  >
    {afterImage ? (
      <>
        <View style={styles.successIcon}>
          {/* <Text style={{ color: '#fff' }}>✓</Text>
           */}
          <Image source={require('../images/crt.png')} style={{ width: 20, height: 20 }} />
        </View>
        
        <Text style={styles.successText}>Photo uploaded</Text>
        <Text style={styles.uploadSub}>Tap to replace</Text>
      </>
    ) : (
      <>
        <View style={styles.uploadIcon}>
          <Image source={require('../images/upload.png')} style={{ width: 17, height: 15 }} />
        </View>
        <Text style={styles.uploadTitle}>Upload Photo</Text>
        <Text style={styles.uploadSub}>Tap to choose</Text>
      </>
    )}
  </View>


</TouchableOpacity>


<Text style={styles.photoLabel}>Completion Note (Optional)</Text>

<TextInput
  placeholder="Any observations or handover notes..."
  value={note}
  onChangeText={setNote}
  multiline
  style={styles.noteInput}
/>

<TouchableOpacity
  style={[
    styles.submitBtn,
    // (!beforeImage || !afterImage) && { opacity: 0.5 },
  ]}
//   disabled={!beforeImage || !afterImage}
  onPress={() => {
    // Alert.alert('Success', 'Task Submitted');
    navigation.navigate('DeepCleanSuccess');
    
  }}

>
  <Text style={styles.submitText}>Submit</Text>
</TouchableOpacity>
                    {/* <View style={styles.uploadBox}>
                        <View style={styles.uploadIcon}>
                          <Image
                                source={require('../images/upload.png')} // your icon only
                                style={{
                                    width: 17, height: 15, 
                                }}

                            />
                        </View>
                        <Text style={styles.uploadTitle}>Upload Photo</Text>
                        <Text style={styles.uploadSub}>Tap to choose from gallery</Text>
                    </View> */}
                </View>

            </ScrollView>
        </SafeAreaView>
        </KeyboardAvoidingView>
    );
};

export default DeepClean;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 10,
        // backgroundColor: '#F1F1F1',
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.black,
    },

    subtitle: {
        fontSize: 12,
        color: Colors.grey,
    },
    newBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        marginTop: 10,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 16,
        marginLeft: 16,
    },

    newBtnText: {
        color: Colors.white,
        fontSize: 12,
        fontWeight: '600',
    },


    badge: {
        backgroundColor: Colors.lightGrey,
        // paddingHorizontal: 12,
        // paddingVertical: 6,
        padding: 8,
        borderRadius: 20,
    },

    badgeText: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '600',
    },

    card: {
        backgroundColor: '#fff',
        // margin: 12,
        marginLeft: 12, marginRight: 12,
        padding: 16,
        borderRadius: 16,

        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 6,
    },

    sectionTitle: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '700',
        marginBottom: 10,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },

    col: {
        width: '48%',
    },

    label: {
        fontSize: 11,
        color: '#9CA3AF',
        fontWeight: '600',
    },

    value: {
        fontSize: 14,
        fontWeight: '700',
        marginTop: 2,
    },

    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        // marginVertical: 10,
    },

    desc: {
        fontSize: 13,
        color: '#6B7280',
        marginTop: 4,
    },

    statusLabel: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 10,
    },

    statusRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },

    statusBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        marginRight: 8,
        marginBottom: 8,
    },

    statusActive: {
        backgroundColor: '#6B7280',
    },

    statusText: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '600',
    },

    statusTextActive: {
        color: '#fff',
    },

    photoLabel: {
        marginTop: 14,
        fontSize: 13,
        fontWeight: '600',
    },

    uploadBox: {
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 20,
        alignItems: 'center',
    },

    uploadIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#DBEAFE',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },

    uploadTitle: {
        fontSize: 14,
        fontWeight: '700',
    },

    uploadSub: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 4,
    },



    uploadedBox: {
  backgroundColor: '#E8F5E9',
  borderColor: '#66BB6A',
},

successIcon: {
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: '#1B5E20',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 8,
},

successText: {
  fontSize: 15,
  fontWeight: '700',
  color: '#1B5E20',
},

noteInput: {
  marginTop: 10,
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 12,
  padding: 14,
  height: 70,
  textAlignVertical: 'top',
  backgroundColor: Colors.lightGrey,
},

submitBtn: {
  marginTop: 20,
  backgroundColor: '#0F1E4B',
  padding: 16,
  borderRadius: 12,
  alignItems: 'center',
},

submitText: {
  color: '#fff',
  fontWeight: '700',
  fontSize: 16,
},
});