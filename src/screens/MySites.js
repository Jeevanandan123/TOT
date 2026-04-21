import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    FlatList,
    TouchableOpacity,
    Image,
} from 'react-native';
import { Color } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const DATA = [
    {
        id: '1',
        name: 'Infosys Ltd',
        city: 'Coimbatore',
        workers: 8,
        time: 'Today, 09:30 AM',
        status: 'Visited',
    },
    {
        id: '2',
        name: 'Wipro Technologies',
        city: 'Coimbatore',
        workers: 8,
        time: '-- : --',
        status: 'Not Visit',
    },
    {
        id: '3',
        name: 'Embassy Group',
        city: 'Coimbatore',
        workers: 8,
        time: 'Today, 09:30 AM',
        status: 'Visited',
    },
    {
        id: '4',
        name: 'KPMG India',
        city: 'Coimbatore',
        workers: 8,
        time: '-- : --',
        status: 'Not Visit',
    },
    {
        id: '5',
        name: 'Biocon Ltd',
        city: 'Coimbatore',
        workers: 8,
        time: '-- : --',
        status: 'Not Visit',
    },
];

const MySites = () => {
    const navigation = useNavigation();

    const renderItem = ({ item }) => {
        const isVisited = item.status === 'Visited';

        return (
            <TouchableOpacity activeOpacity={0.9}>
                <View
                    style={[
                        styles.card,
                        {
                            borderLeftColor: isVisited ? '#2E7D32' : '#D32F2F',
                        },
                    ]}
                >
                    {/* 🔹 TOP ROW */}
                    <View style={[styles.rowBetween, {
                        paddingLeft: 16,
                        paddingRight: 16,
                        paddingTop: 16,
                    }]}>
                        <View>
                            <Text style={styles.title}>{item.name}</Text>
                            <Text style={styles.city}>{item.city}</Text>
                        </View>

                        <View
                            style={[
                                styles.statusBadge,
                                {
                                    backgroundColor: isVisited ? '#E8F5E9' : '#FFEBEE',
                                },
                            ]}
                        >
                            <View
                                style={[
                                    styles.dot,
                                    { backgroundColor: isVisited ? '#2E7D32' : '#D32F2F' },
                                ]}
                            />
                            <Text
                                style={[
                                    styles.statusText,
                                    { color: isVisited ? '#2E7D32' : '#D32F2F' },
                                ]}
                            >
                                {item.status}
                            </Text>
                        </View>
                    </View>

                    {/* 🔹 DIVIDER */}
                    <View style={[styles.divider, {
                        marginTop: 10,
                        // marginBottom:5
                    }]} />

                    {/* 🔹 BOTTOM ROW */}
                    <TouchableOpacity
                        onPress={() => {
                            navigation.navigate('SiteVisit');

                        }}
                        style={[styles.rowBetween,
                        {
                            backgroundColor: "#F7F8FA",
                            padding: 8

                        }
                        ]}>
                        <View style={[styles.row, {

                        }]}>
                            {/* <Text style={styles.icon}>👥</Text>
               */}
                            <Image
                                source={require('../images/person.png')} // your icon only
                                style={{
                                    width: 15, height: 15,
                                    //   marginTop: 20,
                                }}

                            />
                            <Text style={styles.subText}>{item.workers} Workers</Text>
                        </View>

                        <View style={styles.row}>
                            {/* <Text style={styles.icon}>⏱</Text>
               */}
                            <Image
                                source={require('../images/Icon-4.png')} // your icon only
                                style={{
                                    width: 15, height: 15,
                                    marginLeft: 10
                                    //   marginTop: 20,
                                }}

                            />

                            <Text
                                style={[
                                    styles.time,
                                    isVisited && { color: '#43A047' },

                                ]}
                            >
                                {item.time}
                            </Text>
                        </View>

                        {/* <Text style={styles.arrow}>›</Text> */}
                        <Image
                            source={require('../images/forward.png')} // your icon only
                            style={{
                                width: 25, height: 25,
                                marginLeft: 'auto'
                            }}

                        />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* 🔹 HEADER */}
            <View style={styles.header}>
                <View style={[styles.row, {
                    marginTop: 20
                }]}>
                    {/* <Text style={{ fontSize: 20 }}>🏢</Text> */}
                    <TouchableOpacity
                        // style={styles.back}
                        style={styles.backBtn}
                        onPress={() => {
                            navigation.goBack();
                        }}
                    >
                        <Image
                            source={require('../images/sites.png')} // your icon only
                            style={{
                                width: 20, height: 20, marginRight: 10
                                //   marginTop: 20,
                            }}

                        />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}> My Sites</Text>
                </View>

                <View style={[styles.assignBadge, {
                    marginTop: 20,
                    flexDirection: "row"
                }]}>
                    <Image
                        source={require('../images/bag.png')} // your icon only
                        style={{
                            width: 15, height: 15,
                            marginTop: 3,
                        }}

                    />
                    <Text style={styles.assignText}> 6 Assigned</Text>
                </View>
            </View>
            <View style={[styles.divider, {
                // marginBottom:10
            }]} />
            {/* 🔹 DATE */}
            <Text style={styles.date}>TODAY — MON, 9 MAR 2026</Text>

            {/* 🔹 LIST */}
            <FlatList
                data={DATA}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
};

export default MySites;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        alignItems: 'center',
        backgroundColor: Colors.white,


    },

    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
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
        fontWeight: '600',
    },

    date: {
        marginLeft: 16,
        marginBottom: 10,
        marginTop: 10,
        color: '#6B7280',
        fontWeight: '600',
    },

    card: {
        backgroundColor: '#fff',
        marginHorizontal: 12,
        marginVertical: 8,
        // padding: 16,
        paddingBottom: 16,
        borderRadius: 16,
        borderLeftWidth: 4,

        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
    },

    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    title: {
        fontSize: 16,
        fontWeight: '700',
    },

    city: {
        color: '#2563EB',
        marginTop: 2,
        fontWeight: '500',
    },

    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },

    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },

    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        // marginVertical: 10,
    },

    subText: {
        color: '#6B7280',
        marginLeft: 4,
    },

    icon: {
        fontSize: 14,
    },

    time: {
        marginLeft: 4,
        color: '#6B7280',
        fontWeight: '500'
    },

    arrow: {
        fontSize: 20,
        color: '#9CA3AF',
    },
});