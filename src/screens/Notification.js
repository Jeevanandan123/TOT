import React, { useState, useEffect } from 'react';

import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Image,
    FlatList,
} from 'react-native';
import { Colors } from '../assets/colors';

const notifications = [
    {
        id: '1',
        title: 'Payslip Ready',
        desc: 'Your payslip for February is ready. Net Pay: ₹38,450',
        time: '2h ago',
        icon: require('../images/pays.png'),
        color: '#E3F2FD',
        unread: true,
    },
    {
        id: '2',
        title: 'Leave Approved',
        desc: 'Your Casual Leave request for Mar 15–16 has been approved.',
        time: '1d ago',
        icon: require('../images/approve.png'),
        color: '#F3E5F5',
        unread: true,
    },
    {
        id: '3',
        title: 'Task Overdue',
        desc: 'Toilet Cleaning — Block A is overdue at Infosys Campus.',
        time: '3h ago',
        icon: require('../images/overdue.png'),
        color: '#FFF3E0',
        unread: false,
    },
    {
        id: '4',
        title: 'Low Stock Alert',
        desc: 'Floor Cleaner at Infosys Campus is running low — 2 litres remaining.',
        time: '5h ago',
        icon: require('../images/ruby.png'),
        color: '#E1F5FE',
        unread: false,
    },
    {
        id: '5',
        title: 'Attendance Reminder',
        desc: 'Team attendance for Infosys Campus has not been submitted yet.',
        time: '6h ago',
        icon: require('../images/att.png'),
        color: '#E3F2FD',
        unread: false,
    },
];

const Notification = ({ navigation }) => {
    const [data, setData] = useState(
        notifications.map(item => ({ ...item, selected: true })) // 👈 all highlighted initially
    );
    // const renderItem = ({ item, index }) => (
    //     <View>
    //         <View style={styles.itemRow}>

    //             {/* ICON */}
    //             <View style={[styles.iconBox, { backgroundColor: item.color }]}>
    //                 <Image source={item.icon} style={styles.icon} />
    //             </View>

    //             {/* TEXT */}
    //             <View style={{ flex: 1 }}>
    //                 <Text style={styles.title}>{item.title}</Text>
    //                 <Text style={styles.desc}>{item.desc}</Text>
    //                 <Text style={styles.time}>{item.time}</Text>
    //             </View>

    //             {/* UNREAD DOT */}
    //             {item.unread && <View style={styles.dot} />}
    //         </View>

    //         {/* DIVIDER */}
    //         {index !== notifications.length - 1 && <View style={styles.divider} />}
    //     </View>
    // );

    const handlePress = (id) => {
        const updated = data.map(item =>
            item.id === id ? { ...item, selected: false } : item
        );
        setData(updated);
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* HEADER */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Notifications</Text>

                  <TouchableOpacity onPress={() => {
                             navigation.goBack();
                           }}
                           >
                             {/* <Text style={{ fontSize: 18 }}>✕</Text> */}
                 
                             <Image
                               source={require('../images/Button.png')} // your icon only
                               style={{
                                 width: 40, height: 40, 
                               }}
                 
                             />
                           </TouchableOpacity>
            </View>
                    <View style={styles.divider1} />
            

            {/* LIST */}
            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                    <TouchableOpacity onPress={() => handlePress(item.id)}>

                        <View
                            style={[
                                styles.itemRow,
                                item.selected && styles.selectedItem // 👈 highlight
                            ]}
                        >

                            {/* ICON */}
                            <View style={[styles.iconBox, { backgroundColor: item.color }]}>
                                <Image source={item.icon} 
                                style={styles.icon}

                                 />
                            </View>

                            {/* TEXT */}
                            <View style={{ flex: 1 }}>
                                <Text style={styles.title}>{item.title}</Text>
                                <Text style={styles.desc}>{item.desc}</Text>
                                <Text style={styles.time}>{item.time}</Text>
                            </View>

                            {/* DOT */}
                            {item.selected && <View style={styles.dot} />}
                        </View>

                        {/* Divider */}
                        {index !== data.length - 1 && <View style={styles.divider} />}
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
};

export default Notification;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingTop: 20,
        
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderColor: '#eee',
        
    },

    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
    },

    close: {
        fontSize: 20,
        color: '#555',
    },

    itemRow: {
        flexDirection: 'row',
        padding: 16,
        alignItems: 'flex-start',
        backgroundColor: '#fff',
        paddingLeft: 20,
        paddingRight: 20,
    },

    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },

    icon: {
        width: 22,
        height: 22,
        resizeMode: 'contain',
    },

    title: {
        fontSize: 15,
        fontWeight: '700',
        color: '#111',
    },

    desc: {
        fontSize: 13,
        color: '#666',
        marginTop: 2,
    },

    time: {
        fontSize: 12,
        color: '#9CA3AF',
        marginTop: 4,
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#1976D2',
        marginLeft: 6,
        marginTop: 6,
    },

    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginLeft: 72,
    },
divider1:{
   height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
},



    selectedItem: {
        backgroundColor: '#EEF4FF',
        borderLeftWidth: 4,
        borderLeftColor: '#1976D2'
    },
});