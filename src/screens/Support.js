import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    FlatList,
    Image,
    Modal,
    TextInput
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';
import { Dropdown } from 'react-native-element-dropdown';
const Support = () => {
    const navigation = useNavigation();

    const [activeTab, setActiveTab] = useState('help');
    const [modalVisible, setModalVisible] = useState(false);
    const [category, setCategory] = useState(null);
    const [subject, setSubject] = useState('');
    const [description, setDescription] = useState('');

    const tickets = [
        {
            id: 'SUP-00138',
            title: 'February payslip shows incorrect',
            type: 'Payroll Issue',
            priority: 'Medium',
            status: 'In Progress',
            date: 'Submitted 02 Mar 2026',
            dept: 'HR — Payroll Dept.',
            color: '#1976D2',
            bg: '#E8F5E9',
               icon: require('../images/issue.png'),
        },
        {
            id: 'SUP-00131',
            title: 'Approved leave not reflecting',
            type: 'Leave Issue',
            priority: 'Low',
            status: 'Completed',
            date: 'Submitted 28 Feb 2026',
            dept: '',
            color: '#2E7D32',
            bg: '#FFF3E0',
            icon: require('../images/leaveAtten.png'),
        },
    ];
    const categoryData = [
        { label: 'Payroll Issue', value: 'payroll' },
        { label: 'Leave Issue', value: 'leave' },
        { label: 'Technical Issue', value: 'tech' },
        { label: 'Attendance Issue', value: 'attendance' },
    ];
    const issues = [
        {
            title: 'Payroll Issue',
            subtitle: 'Payslip errors, salary queries',
            icon: require('../images/issue.png'),
            bg: '#E8F5E9',
        },
        {
            title: 'Leave Issue',
            subtitle: 'Leave balance, approval issues',
            icon: require('../images/leaveAtten.png'),
            bg: '#FFF3E0',
        },
        {
            title: 'App / Technical',
            subtitle: 'App bugs, feature not working',
            icon: require('../images/payroll.png'),
            bg: '#E0F2F1',
        },
        {
            title: 'Attendance Issue',
            subtitle: 'Check-in/out not recorded',
            icon: require('../images/levaeClock.png'),
            bg: '#FFEBEE',
        },
    ];

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                <Image source={item.icon} style={styles.icon} />
            </View>

            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSub}>{item.subtitle}</Text>
        </View>
    );

    const renderTicket = ({ item }) => {
        const isCompleted = item.status === 'Completed';
        const isInProgress = item.status === 'In Progress';

        const borderColor = isCompleted
            ? '#1B5E20'
            : isInProgress
                ? '#1976D2'
                : '#FFE082';

        const badgeBg = isCompleted
            ? '#E8F5E9'
            : isInProgress
                ? '#E3F2FD'
                : '#FFF8E1';

        const badgeText = isCompleted
            ? '#1B5E20'
            : isInProgress
                ? '#1565C0'
                : '#E65100';

        return (
            <View style={[styles.leaveStyleCard, { borderLeftColor: borderColor }]}>

                {/* HEADER */}

                <View style={{
                    flexDirection: "row"
                }}>



                    <View style={{ backgroundColor: item.bg || '#fff', padding: 10, borderRadius: 10,
                        width:"50",
                        height:"50",
                        marginTop:10,
                        marginRight:10,

                     }}>

                        <Image
                            source={item.icon}
                            style={{
                                width: 25, height: 25,margin:3
                            }}

                        />
                    </View>
                    <View>
                       
                        <View style={{
                                   flexDirection: "row",
                           justifyContent:"space-between"
                     
                        }}>
                             {/* <View style={{
                                
                             }}> */}
                            <View style={{ flexDirection: "row" }}>
                                
                                <Text style={{
                                    color: Colors.grey,
                                    fontSize: 12,
                                    backgroundColor: "#E8E8E8",
                                    padding: 5, borderRadius: 15,
                                    marginTop:3,
                                    fontWeight: "700",marginRight:5

                                }}>{item.id}</Text>
                                <Text style={{
                                    color: "#E65100",
                                    fontSize: 12,
                                    backgroundColor: "#FFF3E0",
                                    padding: 5, borderRadius: 15,
                                    fontWeight: "700"
                                }}>{item.priority}</Text>
                            </View>

                        

                            <View 
                            style={[styles.badge, { backgroundColor: badgeBg,
                               
                             }]}
                            >
                                <Text style={[styles.badgeText, { color: badgeText,
                                   
                                 }]}>
                                    {item.status}
                                </Text>
                            </View>

                        {/* </View> */}

                        </View>

                        {/* TITLE */}
                        <Text style={styles.ticketTitle}>{item.title}</Text>

                        {/* DATE */}
                        <Text style={styles.date}>{item.type}</Text>
                    </View>
                </View>
                {/* INFO */}
                <View style={styles.infoBox}>
  <Image
                        source={require('../images/leave.png')}
                        style={{ width: 18, height: 18 }}
                    />
                    <Text style={styles.infoText}>
                        {item.date }
                    </Text>
                    <Image
                        source={require('../images/approved.png')}
                        style={{ width: 18, height: 18,marginLeft:20 }}
                    />
                    <Text style={styles.infoText}>
                        {item.dept || 'Support Team'}
                    </Text>
                </View>

            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* 🔹 HEADER */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' ,
                backgroundColor:Colors.white
            }}>
                <View style={styles.header}>
                    {/* <TouchableOpacity style={styles.backBtn}>
          <Text style={{ fontSize: 18 }}>←</Text>
        </TouchableOpacity> */}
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
                                width: 25, height: 25, marginTop: 10, marginRight: 10,
                            }}

                        />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => {
                        navigation.goBack();
                    }}>
                        <Text style={styles.title}>Support</Text>
                        <Text style={styles.subtitle}>We’re here to help</Text>
                    </TouchableOpacity>


                </View>

                <View >

                    <TouchableOpacity style={styles.newBtn}

                        onPress={() => setModalVisible(true)}>
                        <Image
                            source={require('../images/send.png')} // your icon only
                            style={{
                                width: 15, height: 15, marginTop: 3, marginLeft: 3, marginRight: 3
                            }}

                        />
                        <Text style={styles.newBtnText}> New Request</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={styles.divider} />


            {/* 🔹 SEGMENT TAB */}
            <View style={styles.tabContainer}>
                <TouchableOpacity onPress={() => setActiveTab('help')} style={styles.tab}>
                    <Text style={[styles.tabText, activeTab === 'help' && styles.activeTab]}>
                        Help Centre
                    </Text>
                    {activeTab === 'help' && <View style={styles.activeLine} />}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setActiveTab('tickets')} style={styles.tab}>
                    <Text style={[styles.tabText, activeTab === 'tickets' && styles.activeTab]}>
                        My Tickets (2)
                    </Text>
                    {activeTab === 'tickets' && <View style={styles.activeLine} />}
                </TouchableOpacity>
            </View>

            {/* 🔹 BANNER */}
        

            {/* 🔹 LIST */}
            {activeTab === 'help' && (
                <>

                    <View style={styles.banner}>
                <View style={styles.bannerIcon}>
                    {/* <Text style={{ fontSize: 22 }}>?</Text> */}
                    <Image
                        source={require('../images/help.png')} // your icon only
                        style={{
                            width: 25, height: 25,
                        }}

                    />
                </View>

                <View style={{ flex: 1 }}>
                    <Text style={styles.bannerTitle}>How can we help?</Text>
                    <Text style={styles.bannerSub}>
                        Submit a request and our team will get back to you within 24 hours.
                    </Text>
                </View>
            </View>
                    <Text style={styles.section}>Common Issues</Text>

                    <FlatList
                        data={issues}
                        renderItem={renderItem}
                        keyExtractor={(item, index) => index.toString()}
                        numColumns={2}
                        contentContainerStyle={{
                            marginLeft: 20, marginRight: 20, marginTop: 15, marginBottom: 15
                        }}
                        columnWrapperStyle={{ justifyContent: 'space-between' }}
                    />
                </>
            )}
            {activeTab === 'tickets' && (
                <FlatList
                    data={tickets}
                    renderItem={renderTicket}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16 }}
                />
            )}

            <Modal
                visible={modalVisible}
                transparent
                animationType="slide"
            >
                <TouchableOpacity
  style={styles.modalOverlay}
  activeOpacity={1}
  onPress={() => setModalVisible(false)}
>
                    <TouchableOpacity
    activeOpacity={1}
    style={styles.modalContainer}
    onPress={() => {}} // prevent closing when clicking inside
  >

                        {/* HANDLE */}
                        <View style={styles.dragHandle} />

                        {/* HEADER */}
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>New Support Request</Text>

                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Image
                                    source={require('../images/Button.png')} // your icon only
                                    style={{
                                        width: 45, height: 45, marginTop: 3, marginLeft: 3, marginRight: 3
                                    }}

                                />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.divider} />

                        {/* CATEGORY */}
                        <View style={{
                            flexDirection: "row"
                        }}>
                            <Text style={styles.label}>Category </Text>
                            <Text style={{
                                marginTop: 12,
                                marginBottom: 6,
                                fontSize: 14,
                                fontWeight: '600',
                                color: "#ff0000",
                            }}> *</Text>
                        </View>
                        <Dropdown
                            style={styles.input}
                            data={categoryData}
                            labelField="label"
                            valueField="value"
                            placeholder="Select a category..."
                            placeholderStyle={{ color: Colors.grey }}
                            value={category}
                            onChange={item => setCategory(item.value)}
                        />

                        {/* SUBJECT */}
                        <View style={{
                            flexDirection: "row"
                        }}>
                            <Text style={styles.label}>Subject </Text>
                            <Text style={{
                                marginTop: 12,
                                marginBottom: 6,

                                fontWeight: '600',
                                color: "#ff0000",
                            }}> *</Text>
                        </View>
                        <TextInput
                            style={styles.input}
                            placeholder="Brief summary of your issue"
                            value={subject}
                            onChangeText={setSubject}
                        />

                        {/* DESCRIPTION */}
                        <View style={{
                            flexDirection: "row"
                        }}>
                            <Text style={styles.label}>Description </Text>
                            <Text style={{
                                marginTop: 12,
                                marginBottom: 6,

                                fontWeight: '600',
                                color: "#ff0000",
                            }}> *</Text>
                        </View>
                        <TextInput
                            style={[styles.input, { height: 120 }]}
                            placeholder="Describe your issue in detail so we can help you faster…"
                            multiline
                            value={description}
                            onChangeText={setDescription}
                        />

                        {/* BUTTON */}
                        <TouchableOpacity style={[styles.submitBtn, {
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center"
                        }]}
                          onPress={() => {
                            navigation.navigate('Success');
                            setModalVisible(false);
                        }}
                        >
                            <Image
                                source={require('../images/send.png')} // your icon only
                                style={{
                                    width: 15, height: 15, marginTop: 3, marginLeft: 3, marginRight: 3
                                }}

                            />
                            <Text style={styles.submitText}>Submit Request</Text>
                        </TouchableOpacity>

                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>
        </SafeAreaView>

    );
};

export default Support;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        marginTop:20,
        // justifyContent: 'space-between',
        backgroundColor:Colors.white
    },
    divider: {
        height: 1,
        backgroundColor: Colors.grey, // was #E5E5E5
        opacity: 0.3,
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

    tabContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: 'transparent',
        backgroundColor:Colors.white
    },

    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
    },

    tabText: {
        color: Colors.grey,
        fontSize: 14,
    },

    activeTab: {
        color: Colors.primary,
        fontWeight: '600',
    },

    activeLine: {
        height: 2,
        width: '60%',
        backgroundColor: Colors.primary,
        marginTop: 10,
    },

    banner: {
        flexDirection: 'row',
        backgroundColor: '#EAF2FF',
        margin: 16,
        padding: 16,
        borderRadius: 16,
        marginTop: -10,
    },

    bannerIcon: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: '#C7E1FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },

    bannerTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.black,
    },

    bannerSub: {
        fontSize: 13,
        color: Colors.grey,
        marginTop: 4,
    },

    section: {
        marginLeft: 16,
        fontSize: 16,
        fontWeight: '700',
        color: Colors.black,
    },

    card: {
        width: '48%',
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 14,
        marginBottom: 14,

        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
    },

    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },

    icon: {
        width: 20,
        height: 20,
    },

    cardTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.black,
    },

    cardSub: {
        fontSize: 12,
        color: Colors.grey,
        marginTop: 4,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },

    modalContainer: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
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
        marginBottom: 20,

    },

    modalTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.black,
    },

    label: {
        marginTop: 12,
        marginBottom: 6,
        fontWeight: '700',
        color: Colors.black,
    },

    input: {
        borderWidth: 1,
        borderColor: '#E5E5E5',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 55,
        // backgroundColor: '#F9F9F9',
        fontSize: 16,

    },

    submitBtn: {
        marginTop: 20,
        backgroundColor: Colors.primary,
        padding: 18,
        borderRadius: 20,
        alignItems: 'center',
    },

    submitText: {
        color: '#fff',
        fontWeight: '600',
    },
    ticketCard: {
        flexDirection: 'row',
        borderWidth: 2,
        borderRadius: 16,
        padding: 14,
        marginBottom: 14,
        alignItems: 'center',
    },

    ticketIconBox: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: '#DCE8D9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },

    ticketTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    idBadge: {
        backgroundColor: '#E0E0E0',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        fontSize: 11,
        marginRight: 6,
    },

    priority: {
        backgroundColor: '#FFE0B2',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        fontSize: 11,
        color: '#E65100',
    },

    statusBox: {
        backgroundColor: '#D1E3F8',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 14,
    },

    statusText: {
        fontSize: 12,
        color: '#1D4ED8',
        fontWeight: '600',
    },

    ticketTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: Colors.black,
        marginTop: 4,
    },

    ticketSub: {
        fontSize: 13,
        color: Colors.grey,
        marginTop: 2,
    },

    ticketFooter: {
        fontSize: 12,
        color: Colors.grey,
        marginTop: 6,
    },










    leaveStyleCard: {
        backgroundColor: Colors.white,
        // marginHorizontal: 16,
        marginTop: 12,
        padding: 16,
        borderRadius: 16,
        borderLeftWidth: 4,

        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },

    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    leaveType: {
        fontSize: 15,
        fontWeight: '700',
        color: '#111827',
    },

    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
   
    },

    badgeText: {
        fontSize: 12,
        fontWeight: '600',
    },

    ticketTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
        marginTop: 6,
    },

    date: {
        marginTop: 6,
        fontSize: 13,
        color: '#6B7280',
    },

    infoBox: {
        flexDirection: "row",
        marginTop: 12,
        backgroundColor: '#F3F4F6',
        padding: 10,
        borderRadius: 10,
    },

    infoText: {
        fontSize: 13,
        color: '#374151',
        marginLeft: 5,
    },
});