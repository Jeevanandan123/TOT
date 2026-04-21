import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Image,
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const SiteSuccess = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>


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
                                            source={require('../images/arrow.png')} // your icon only
                                            style={{
                                                width: 25, height: 25, marginRight: 10,
                                                marginTop: 20,
                                            }}
            
                                        />
                                    </TouchableOpacity>
            
                                    <TouchableOpacity
                                        style={{
                                            marginTop: 10,
                                        }}
                                        onPress={() => {
                                            navigation.goBack();
                                        }}>
                                        <Text style={styles.title}>Site Management</Text>
                                    </TouchableOpacity>
            
            
                                </View>
            
                                <View >
                                      <View style={styles.locationBadge}>
                                                       <Image
                                                           source={require('../images/location.png')}
                                                           style={{ width: 14, height: 14, marginRight: 6 }}
                                                       />
                                                       <Text style={styles.locationText}>Infosys Campus</Text>
                                                   </View>
                                 
                                </View>
                            </View>
                            <View style={styles.divider} />

            <View style={styles.divider} />

            {/* 🔹 CONTENT */}
            <View style={styles.content}>

                {/* ICON */}
                <View style={styles.iconWrapper}>
                    <Image
                        source={require('../images/succ.png')} // ✅ use your check icon
                        style={styles.icon}
                    />
                </View>

                {/* TITLE */}
                <Text style={styles.title}>Success!</Text>

                {/* SUBTEXT */}
                <Text style={styles.subtitle}>
                  Your responses have been recorded successfully. You can now proceed to check out.
                </Text>

                {/* BUTTON */}
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.buttonText}>Continue To Checkout</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    );
};

export default SiteSuccess;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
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

      badge: {
        backgroundColor: "#E8F5E9",
        borderColor:"#A5D6A7",
        borderWidth:1,
        // paddingHorizontal: 12,
        // paddingVertical: 6,
        padding: 8,
        borderRadius: 20,
    },

    badgeText: {
        fontSize: 12,
        color: "#1B5E20",
        fontWeight: '600',
    },

    subtitle: {
        fontSize: 15,
        color: Colors.grey,
        marginTop:10,
        textAlign:"center"
    },

    back: {
        fontSize: 20,
        marginRight: 10,
    },

    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.black,
    },

    divider: {
        height: 1,
        backgroundColor: Colors.grey,
        opacity: 0.3,
    },

    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },

    iconWrapper: {
        width: 90,
        height: 90,
        borderRadius: 50,
        backgroundColor: '#E6F4EA', // light green bg
        justifyContent: 'center',
        alignItems: 'center',
        // marginBottom: 20,
    },

    icon: {
        width: 50,
        height: 50,
        // tintColor: '#2E7D32',
    },

    title: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.black,
        marginTop: 10,
    },
        locationBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#60A5FA',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#EAF2FF',
        marginTop: 20,
        marginRight:20
    },

    locationText: {
        color: '#2563EB',
        fontSize: 12,
        fontWeight: '600',
    },

statusText: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '600',
    },

    statusTextActive: {
        color: '#fff',
    },


    button: {
        marginTop: 30,
        backgroundColor: Colors.primary,
        width: '100%',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },

    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 15,
    },
});