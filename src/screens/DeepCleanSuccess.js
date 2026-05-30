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

const DeepCleanSuccess = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>

            {/* 🔹 HEADER */}
            {/* <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Support</Text>
      </View> */}
            {/* <View style={styles.header}>
                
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
                            width: 25, height: 25, marginTop: 15,
                        }}

                    />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => {
                    navigation.goBack();
                }}>
                    <Text style={styles.title}>Cafeteria Deep Clean</Text>

                </TouchableOpacity>
                <Text
                    style={[
                        styles.statusText,
                        // active && styles.statusTextActive,
                    ]}
                >
                    Completed
                </Text>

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
                                            // navigation.goBack();
                        navigation.navigate('TodayTasks')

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
                                            // navigation.goBack();
                        navigation.navigate('TodayTasks')


                                        }}>
                                        <Text style={styles.title}>Cafeteria Deep Clean</Text>
                                    </TouchableOpacity>
            
            
                                </View>
            
                                <View >
                                    <View style={[styles.badge, {
                                        marginTop: 20, marginRight: 20
                                    }]}>
                                        <Text style={styles.badgeText}>Completed</Text>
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
                <Text style={styles.title}>Task Updated!</Text>

                {/* SUBTEXT */}
                <Text style={styles.subtitle}>
                    Status set to Completed. Record submitted.
                </Text>

                {/* BUTTON */}
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => 
                        // navigation.goBack()
                        navigation.navigate('TodayTasks')
                    }

                >
                    <Text style={styles.buttonText}>Back to Tasks</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    );
};

export default DeepCleanSuccess;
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
        marginTop:10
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