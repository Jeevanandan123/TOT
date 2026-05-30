import React, { useState, useEffect } from 'react';

import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Image,
    Modal, ScrollView,
    TextInput,
    Alert,
    FlatList
} from 'react-native';
import { Colors } from '../assets/colors';
import { Dropdown } from 'react-native-element-dropdown';
import { useNavigation } from '@react-navigation/native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
const SiteRequire = () => {
    const navigation = useNavigation();

    const [showQuestions, setShowQuestions] = useState(false);
    const [activeTab, setActiveTab] = useState('visit');
    const [answers, setAnswers] = useState({
        walk: '',
        employee: '',
        feedback: '',
    });

    const options = [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' },
    ];
    const [showTrainingModal, setShowTrainingModal] = useState(false);

    const [training, setTraining] = useState({
        name: '',
        date: '',
        time: '',
        category: '',
        participants: '',
        description: '',
        proof: null,
        fileName: '',
    });

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [showParticipantsModal, setShowParticipantsModal] = useState(false);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [search, setSearch] = useState('');

    const users = [
        { id: '1', name: 'Suresh M', code: 'FM-001' },
        { id: '2', name: 'Anita R', code: 'FM-002' },
        { id: '3', name: 'Priya S', code: 'FM-003' },
        { id: '4', name: 'Deepak V', code: 'FM-004' },
        { id: '5', name: 'Meena T', code: 'FM-005' },
        { id: '6', name: 'Ramesh K', code: 'FM-006' },
    ];
    const trainings = [
        {
            id: '1',
            title: 'Fire Safety & Emergency Response',
            category: 'SAFETY',
            date: 'Mar 05, 2026',
            time: '10:00 AM',
            description:
                'Comprehensive fire safety training covering emergency procedures, fire extinguisher use, and evacuation protocols.',
        },
        {
            id: '2',
            title: 'Hygiene Standards Workshop',
            category: 'HEALTH & HYGIENE',
            date: 'Feb 20, 2026',
            time: '14:30 PM',
            description:
                'Workshop on maintaining hygiene standards in cleaning operations and industry best practices.',
        },
    ];
    const [pickerModal, setPickerModal] = useState(false);
    const [previewModal, setPreviewModal] = useState(false);

    useEffect(() => {
        setTraining({
            ...training,
            participants: selectedUsers,
        });
    }, [selectedUsers]);

    const RequirementCard = ({ icon, title, desc, onPress }) => {
        return (
            <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
                <View style={styles.card}>
                    <View style={styles.iconBox}>
                        <Image source={icon} style={{ width: 20, height: 20 }} tintColor={Colors.blue} />
                    </View>

                    <View style={{ flex: 1 }}>
                        <Text style={styles.cardTitle}>{title}</Text>
                        <Text style={styles.cardDesc}>{desc}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };
    const DropdownItem = ({ label, value, onChange }) => {
        return (
            <View style={{ marginTop: 14 }}>
                <Text style={styles.inputLabel}>
                    {label} <Text style={{ color: 'red' }}>*</Text>
                </Text>

                <Dropdown
                    style={styles.dropdown}
                    placeholderStyle={styles.placeholder}
                    selectedTextStyle={styles.selectedText}
                    data={options}
                    labelField="label"
                    valueField="value"
                    placeholder="Select a category..."
                    value={value}
                    onChange={(item) => onChange(item.value)}
                />
            </View>
        );
    };
    // const pickImage = () => {
    //     Alert.alert('Upload Proof', 'Choose option', [
    //         {
    //             text: 'Camera',
    //             onPress: () => {
    //                 launchCamera({ mediaType: 'photo' }, (res) => {
    //                     if (res.assets && res.assets.length > 0) {
    //                         const file = res.assets[0];

    //                         setTraining({
    //                             ...training,
    //                             proof: file.uri,
    //                             fileName: file.fileName || 'photo.jpg',
    //                         });
    //                     }
    //                 });
    //             },
    //         },
    //         {
    //             text: 'Gallery',
    //             onPress: () => {
    //                 launchImageLibrary({ mediaType: 'photo' }, (res) => {
    //                     if (res.assets && res.assets.length > 0) {
    //                         const file = res.assets[0];

    //                         setTraining({
    //                             ...training,
    //                             proof: file.uri,
    //                             fileName: file.fileName || 'image.jpg',
    //                         });
    //                     }
    //                 });
    //             },
    //         },
    //         { text: 'Cancel', style: 'cancel' },
    //     ]);
    // };
    const pickImage = () => {
        setPickerModal(true);
    };
    const truncateFileName = (name) => {
        if (!name) return '';

        return name.length > 15
            ? name.substring(0, 15) + '...'
            : name;
    };
    const handleCamera = () => {
        setPickerModal(false);

        launchCamera({ mediaType: 'photo' }, (res) => {
            if (res.assets?.length > 0) {
                const file = res.assets[0];

                setTraining({
                    ...training,
                    proof: file.uri,
                    fileName: file.fileName || 'photo.jpg',
                });
            }
        });
    };

    const handleGallery = () => {
        setPickerModal(false);

        launchImageLibrary({ mediaType: 'photo' }, (res) => {
            if (res.assets?.length > 0) {
                const file = res.assets[0];

                setTraining({
                    ...training,
                    proof: file.uri,
                    fileName: file.fileName || 'image.jpg',
                });
            }
        });
    };

    const onDateChange = (event, selectedDate) => {
        setShowDatePicker(false);
        if (selectedDate) {
            setTraining({
                ...training,
                date: selectedDate.toDateString(),
            });
        }
    };

    const onTimeChange = (event, selectedTime) => {
        setShowTimePicker(false);
        if (selectedTime) {
            setTraining({
                ...training,
                time: selectedTime.toLocaleTimeString(),
            });
        }
    };
    const TrainingSection = () => {
        return (
            <View style={{
                marginTop: 16,
                paddingHorizontal: 16
            }}>

                {/* TITLE */}
                <Text style={styles.trainingTitle}>Training Records</Text>
                <Text style={styles.trainingSub}>2 trainings completed</Text>

                {/* ADD BUTTON */}
                <TouchableOpacity
                    style={styles.addBtn}
                    onPress={() => setShowTrainingModal(true)}
                >
                    <Image source={require('../images/star.png')} style={{ width: 20, height: 20 }} />

                    <Text style={styles.addText}> Add New Training</Text>
                </TouchableOpacity>

                {/* CARD 1 */}

                {trainings.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.trainingCard}
                        onPress={() =>
                            navigation.navigate('TrainingDetails', {
                                training: item,
                            })
                        }
                    >
                        <View style={styles.trainingHeader}>
                            <View style={styles.iconBox}>
                                <Image
                                    source={require('../images/batch.png')}
                                    style={{ width: 20, height: 20 }}
                                />
                            </View>

                            <View style={{ flex: 1 }}>
                                <Text style={styles.trainingName}>{item.title}</Text>

                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{item.category}</Text>
                                </View>
                            </View>
                        </View>

                        {/* DATE + TIME */}
                        <View style={styles.dateBox}>
                            <View style={{ flexDirection: 'row' }}>
                                <Image
                                    source={require('../images/attendence.png')}
                                    style={{ width: 20, height: 20 }}
                                    tintColor="#1565C0"
                                />
                                <Text style={{ fontWeight: '500', marginLeft: 5 }}>
                                    {item.date}
                                </Text>
                            </View>

                            <View style={{ flexDirection: 'row', marginLeft: 20 }}>
                                <Image
                                    source={require('../images/leave.png')}
                                    style={{ width: 20, height: 20 }}
                                    tintColor="#1565C0"
                                />
                                <Text style={{ fontWeight: '500', marginLeft: 5 }}>
                                    {item.time}
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.trainingDesc}>{item.description}</Text>
                    </TouchableOpacity>
                ))}
                {/* <TouchableOpacity style={styles.trainingCard}>
                    <View style={styles.trainingHeader}>
                        <View style={styles.iconBox}>
                            <Image source={require('../images/batch.png')} style={{ width: 20, height: 20 }} />
                        </View>

                        <View style={{ flex: 1 }}>
                            <Text style={styles.trainingName}>
                                Fire Safety & Emergency Response
                            </Text>

                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>SAFETY</Text>
                            </View>
                        </View>
                    </View>

                    
                    <View style={styles.dateBox}>
                        <View style={{ flexDirection: "row" }}>
                            <Image source={require('../images/attendence.png')}
                                style={{ width: 20, height: 20 }} tintColor={"#1565C0"} />

                            <Text style={{
                                color: Colors.black,
                                fontWeight: "500"
                            }}> Mar 05, 2026</Text>
                        </View>

                        <View style={{ flexDirection: "row", marginLeft: 20 }}>
                            <Image source={require('../images/leave.png')}
                                style={{ width: 20, height: 20 }} tintColor={"#1565C0"} />

                            <Text style={{ color: Colors.black, fontWeight: "500" }}> 10:00 AM</Text>
                        </View>

                    </View>

                    <Text style={styles.trainingDesc}>
                        Comprehensive fire safety training covering emergency procedures, fire extinguisher use, and evacuation protocols.
                    </Text>
                </TouchableOpacity>

               
                <TouchableOpacity style={styles.trainingCard}>
                    <View style={styles.trainingHeader}>
                        <View style={styles.iconBox}>
                            <Image source={require('../images/batch.png')} style={{ width: 20, height: 20 }} />
                        </View>

                        <View style={{ flex: 1 }}>
                            <Text style={styles.trainingName}>
                                Hygiene Standards Workshop
                            </Text>

                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>HEALTH & HYGIENE</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.dateBox}>
                        <View style={{ flexDirection: "row" }}>
                            <Image source={require('../images/attendence.png')}
                                style={{ width: 20, height: 20 }} tintColor={"#1565C0"} />

                            <Text style={{
                                color: Colors.black,
                                fontWeight: "500",
                            }}> Feb 20, 2026</Text>
                        </View>

                        <View style={{ flexDirection: "row", marginLeft: 20 }}>
                            <Image source={require('../images/leave.png')}
                                style={{ width: 20, height: 20 }} tintColor={"#1565C0"} />

                            <Text style={{ color: Colors.black, fontWeight: "500" }}> 14:30 PM</Text>
                        </View>

                    </View>


                    <Text style={styles.trainingDesc}>
                        Workshop on maintaining hygiene standards in cleaning operations and industry best practices.
                    </Text>
                </TouchableOpacity> */}

            </View>
        );
    };
    const toggleUser = (user) => {
        const exists = selectedUsers.find((u) => u.id === user.id);

        if (exists) {
            setSelectedUsers(selectedUsers.filter((u) => u.id !== user.id));
        } else {
            setSelectedUsers([...selectedUsers, user]);
        }
    };

    // const DropdownItem = ({ label, value, onSelect }) => {
    //   const [open, setOpen] = useState(false);

    //   return (
    //     <View style={{ marginTop: 14 }}>
    //       <Text style={styles.inputLabel}>
    //         {label} <Text style={{ color: 'red' }}>*</Text>
    //       </Text>

    //       {/* SELECT BOX */}
    //       <TouchableOpacity
    //         style={styles.dropdown}
    //         onPress={() => setOpen(!open)}
    //       >
    //         <Text style={{ color: value ? '#111' : Colors.grey }}>
    //           {value || 'Select a category...'}
    //         </Text>

    //         <Text>⌄</Text>
    //       </TouchableOpacity>

    //       {/* OPTIONS */}
    //       {open && (
    //         <View style={styles.dropdownList}>
    //           {['Yes', 'No'].map((item) => (
    //             <TouchableOpacity
    //               key={item}
    //               style={styles.option}
    //               onPress={() => {
    //                 onSelect(item);
    //                 setOpen(false);
    //               }}
    //             >
    //               <Text>{item}</Text>
    //             </TouchableOpacity>
    //           ))}
    //         </View>
    //       )}
    //     </View>
    //   );
    // };


    return (
        <SafeAreaView style={styles.container}>

            {/* 🔹 HEADER */}
            <View style={styles.header}>
                <Text style={styles.title}>Site Management</Text>

                <View style={styles.locationBadge}>
                    <Image
                        source={require('../images/location.png')}
                        style={{ width: 14, height: 14, marginRight: 6 }}
                    />
                    <Text style={styles.locationText}>Infosys Campus</Text>
                </View>
            </View>

            {/* 🔹 TABS */}
            <View style={styles.tabRow}>

                {/* SITE VISIT */}
                <TouchableOpacity
                    style={styles.tab}
                    onPress={() => setActiveTab('visit')}
                >
                    <Text style={[
                        styles.tabText,
                        activeTab === 'visit' && styles.activeTabText
                    ]}>
                        Site Visit
                    </Text>

                    {activeTab === 'visit' && <View style={styles.activeLine} />}
                </TouchableOpacity>

                {/* TRAINING */}
                <TouchableOpacity
                    style={styles.tab}
                    onPress={() => setActiveTab('training')}
                >
                    <Text style={[
                        styles.tabText,
                        activeTab === 'training' && styles.activeTabText
                    ]}>
                        Site Training
                    </Text>

                    {activeTab === 'training' && <View style={styles.activeLine} />}
                </TouchableOpacity>

            </View>
            {/* 🔹 CHECK-IN CARD */}










            {activeTab === 'visit' ? (
                <>

                    <View style={styles.checkCard}>
                        <Text style={styles.date}>MARCH 9, 2026 — DETAIL</Text>

                        <View style={styles.checkRow}>
                            <View style={styles.checkIcon}>
                                <Image
                                    source={require('../images/in.png')}
                                    style={{ width: 18, height: 18 }}
                                />
                            </View>

                            <View>
                                <Text style={styles.checkLabel}>Check-In</Text>
                                <Text style={styles.checkTime}>09:05 AM</Text>
                            </View>
                        </View>
                    </View>

                    {/* 🔹 ANSWER BUTTON */}
                    <TouchableOpacity style={styles.answerBtn}>
                        <Image
                            source={require('../images/answer.png')}
                            style={{ width: 18, height: 18, marginRight: 8 }}
                        />
                        <Text style={styles.answerText}>Answer Questions</Text>
                    </TouchableOpacity>

                    {/* 🔹 SECTION TITLE */}
                    <Text style={styles.section}>
                        SITE VISIT REQUIREMENTS
                    </Text>

                    {/* 🔹 CARDS */}
                    <RequirementCard
                        icon={require('../images/location.png')}
                        title="Walk Through"
                        desc="Inspect site cleanliness, equipment status, and identify areas needing attention."
                        onPress={() => setShowQuestions(true)}
                    />

                    <RequirementCard
                        icon={require('../images/person.png')}
                        title="Employee Discussions"
                        desc="Document conversations with team members about challenges and requirements."
                    />

                    <RequirementCard
                        icon={require('../images/feedback.png')}
                        title="Client Feedback"
                        desc="Collect and record feedback from the client regarding service quality."
                    />


                </>
            ) : (
                <>
                    {/* 🔹 TRAINING UI */}
                    <TrainingSection />
                </>
            )}












            <Modal visible={showQuestions} transparent animationType="slide">
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowQuestions(false)}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        style={styles.modalContainer}
                        onPress={(e) => e.stopPropagation()}
                    >

                        {/* HANDLE */}
                        <View style={styles.dragHandle} />

                        {/* SCROLLABLE CONTENT */}
                        <ScrollView showsVerticalScrollIndicator={false}>

                            <Text style={styles.modalTitle}>Site Visit Questions</Text>
                            <Text style={styles.modalSub}>
                                Please answer all questions to proceed with check-out
                            </Text>

                            <View style={styles.divider} />

                            <DropdownItem
                                label="Walk Through"
                                value={answers.walk}
                                onChange={(val) => setAnswers({ ...answers, walk: val })}
                            />

                            <DropdownItem
                                label="Employee Discussions"
                                value={answers.employee}
                                onChange={(val) => setAnswers({ ...answers, employee: val })}
                            />

                            <DropdownItem
                                label="Feedback from Client"
                                value={answers.feedback}
                                onChange={(val) => setAnswers({ ...answers, feedback: val })}
                            />

                        </ScrollView>

                        {/* ✅ FIXED BUTTONS */}
                        <View style={styles.btnRow}>
                            <TouchableOpacity
                                style={styles.cancelBtn}
                                onPress={() => setShowQuestions(false)}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => {
                                    navigation.navigate('SiteSuccess');
                                }}
                                style={styles.submitBtn}>
                                <Text style={styles.submitText}>Submit</Text>
                            </TouchableOpacity>
                        </View>

                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>

            <Modal visible={showTrainingModal} transparent animationType="slide">
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowTrainingModal(false)}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        style={styles.modalContainer}
                        onPress={(e) => e.stopPropagation()}
                    >

                        {/* HANDLE */}
                        <View style={styles.dragHandle} />

                        <ScrollView showsVerticalScrollIndicator={false}>

                            {/* TITLE */}
                            <View style={{
                                flexDirection: "row",
                                justifyContent: "space-between"
                            }}>


                                <Text style={styles.modalTitle}>New Training</Text>
                                <TouchableOpacity onPress={() =>
                                    setShowTrainingModal(false)
                                }>
                                    <Image
                                        source={require('../images/Button.png')}
                                        style={{ width: 34, height: 34 }}
                                    />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.divider} />

                            {/* NAME */}
                            <View style={{
                                flexDirection: "row"
                            }}>
                                <Text style={styles.label}>Training Name </Text>
                                <Text style={{ color: 'red', marginTop: 10 }}>*</Text>
                            </View>
                            <TextInput
                                placeholder="e.g., Safety & Hygiene Training"
                                style={styles.input}
                                value={training.name}
                                onChangeText={(t) => setTraining({ ...training, name: t })}
                            />

                            {/* DATE + TIME */}
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>

                                {/* DATE */}
                                <View style={{ width: '48%' }}>
                                    <View style={{
                                        flexDirection: "row"
                                    }}>
                                        <Text style={styles.label}>Date </Text>
                                        <Text style={{ color: 'red', marginTop: 10 }}>*</Text>
                                    </View>

                                    <TouchableOpacity
                                        style={[styles.input, {
                                            flexDirection: "row"
                                        }]}
                                        onPress={() => setShowDatePicker(true)}
                                    >
                                        <Image
                                            source={require('../images/attendence.png')} // your icon only
                                            style={{
                                                width: 20, height: 20, marginRight: 10

                                            }}
                                            tintColor={Colors.lightBlue}

                                        />
                                        <Text style={{ color: training.date ? '#111' : Colors.grey }}>
                                            {training.date || 'Select date'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                {/* TIME */}
                                <View style={{ width: '48%' }}>
                                    <View style={{
                                        flexDirection: "row"
                                    }}>
                                        <Text style={styles.label}>Time </Text>
                                        <Text style={{ color: 'red', marginTop: 10 }}>*</Text>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.input}
                                        onPress={() => setShowTimePicker(true)}
                                    >
                                        <Text style={{ color: training.time ? '#111' : Colors.grey }}>
                                            {training.time || 'Select time'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                            </View>

                            {/* CATEGORY */}
                            <View style={{
                                flexDirection: "row"
                            }}>
                                <Text style={styles.label}>Category </Text>
                                <Text style={{ color: 'red', marginTop: 10 }}>*</Text>
                            </View>
                            <TextInput
                                placeholder="e.g., Health & Safety"
                                style={styles.input}
                                onChangeText={(t) => setTraining({ ...training, category: t })}
                            />

                            {/* PARTICIPANTS */}
                            <View style={{
                                flexDirection: "row"
                            }}>
                                <Text style={styles.label}>Participants Count </Text>
                                <Text style={{ color: 'red', marginTop: 10 }}>*</Text>
                            </View>
                            <TouchableOpacity
                                style={styles.input}
                                onPress={() => setShowParticipantsModal(true)}
                            >
                                {/* <Image
                                    source={require('../images/back.png')} // your icon only
                                    style={{
                                        width: 20, height: 20, marginRight: 10
                                      
                                    }}

                                /> */}
                                {/* <Text style={{ color: training.participants ? '#111' : Colors.grey }}>
                                    {
                                        ? `${training.participants.length} selected`
                                        : 'No of people attend'}
                                </Text> */}
                                {training.participants.length > 0 ?



                                    <View style={{
                                        flexDirection: "row",
                                        justifyContent: "space-between"
                                    }}>
                                        <Text style={{ color: training.participants.length > 0 ? '#111' : Colors.grey }}>
                                            {training.participants.length
                                            }
                                        </Text>


                                        <Image
                                            source={require('../images/plus.png')} // your icon only
                                            style={{
                                                width: 20, height: 20,
                                            }}

                                        />
                                    </View>




                                    :
                                    <View style={{
                                        flexDirection: "row",
                                        justifyContent: "space-between"
                                    }}>
                                        <Text style={{ color: training.participants.length > 0 ? '#111' : Colors.grey }}>
                                            No of people attend
                                        </Text>

                                        <Image
                                            source={require('../images/plus.png')} // your icon only
                                            style={{
                                                width: 20, height: 20,
                                            }}

                                        />
                                    </View>
                                }


                            </TouchableOpacity>

                            {/* DESCRIPTION */}
                            <View style={{
                                flexDirection: "row"
                            }}>
                                <Text style={styles.label}>Description </Text>
                                <Text style={{ color: 'red', marginTop: 10 }}>*</Text>
                            </View>
                            <TextInput
                                placeholder="Provide detailed description..."
                                style={[styles.input, { height: 100 }]}
                                multiline
                                onChangeText={(t) => setTraining({ ...training, description: t })}
                            />

                            {/* UPLOAD */}
                            <View style={{
                                flexDirection: "row"
                            }}>
                                <Text style={styles.label}>Upload Proof </Text>
                                <Text style={{ color: 'red', marginTop: 10 }}>*</Text>
                            </View>

                            <TouchableOpacity style={[styles.uploadBox, {
                                borderColor: training.proof ? '#2563EB' : '#ccc',

                            }]} onPress={pickImage}>
                                {training.proof ? (
                                    <>
                                        <View style={styles.fileRow}>
                                            <Image
                                                source={require('../images/uploadProof.png')}
                                                style={{ width: 20, height: 20 }}
                                            />

                                            <Text style={styles.fileName}>
                                                {truncateFileName(training.fileName)}
                                            </Text>
                                        </View>

                                        {/* 🔥 ACTION BUTTONS */}
                                        <View style={styles.actionRow}>

                                            {/* VIEW */}
                                            <TouchableOpacity
                                                style={styles.smallBtn}
                                                onPress={() => setPreviewModal(true)}
                                            >
                                                <Text style={styles.smallBtnText}>View</Text>
                                            </TouchableOpacity>

                                            {/* DELETE */}
                                            <TouchableOpacity
                                                style={[styles.smallBtn, { backgroundColor: '#FFEBEE' }]}
                                                onPress={() =>
                                                    setTraining({
                                                        ...training,
                                                        proof: null,
                                                        fileName: '',
                                                    })
                                                }
                                            >
                                                <Text style={[styles.smallBtnText, { color: '#C62828' }]}>
                                                    Delete
                                                </Text>
                                            </TouchableOpacity>

                                        </View>
                                    </>
                                ) : (
                                    <View style={{ flexDirection: "row" }}>
                                        <Image
                                            source={require('../images/upload.png')}
                                            style={{ width: 20, height: 20 }}
                                            tintColor={Colors.grey}
                                        />
                                        <Text style={{ color: Colors.grey }}> Choose file</Text>
                                    </View>
                                )}
                            </TouchableOpacity>


                        </ScrollView>

                        {/* BUTTONS */}
                        <View style={styles.btnRow}>
                            <TouchableOpacity
                                style={styles.cancelBtn}
                                onPress={() => setShowTrainingModal(false)}
                            >
                                <Text>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() =>
                                    // setShowTrainingModal(false)
                                    navigation.navigate('TrainSuccess')
                                }

                                style={styles.submitBtn}>
                                <Text style={{ color: '#fff' }}>Submit Answers</Text>
                            </TouchableOpacity>
                        </View>

                    </TouchableOpacity>
                </TouchableOpacity>

                {/* DATE PICKER */}
                {showDatePicker && (
                    <DateTimePicker
                        value={new Date()}
                        mode="date"
                        display="default"
                        onChange={onDateChange}
                    />
                )}

                {/* TIME PICKER */}
                {showTimePicker && (
                    <DateTimePicker
                        value={new Date()}
                        mode="time"
                        display="default"
                        onChange={onTimeChange}
                    />
                )}

            </Modal>

            <Modal visible={showParticipantsModal} transparent animationType="slide">
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowParticipantsModal(false)}
                >
                    <TouchableOpacity
                        style={styles.modalContainer}
                        activeOpacity={1}
                        onPress={(e) => e.stopPropagation()}
                    >

                        <View style={styles.dragHandle} />

                        {/* HEADER */}
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }}
                        >
                            <View style={{
                                flexDirection: "row",

                                alignItems: "center"
                            }}>


                                <Text style={{
                                    color: Colors.black,
                                    fontSize: 16,
                                    fontWeight: '600'
                                }}>
                                    Participants
                                </Text>
                                <Text style={{
                                    color: Colors.grey,
                                    fontSize: 14,
                                    fontWeight: '400',
                                    marginLeft: 5
                                }}>
                                    {selectedUsers.length} staff
                                </Text>
                            </View>
                            <TouchableOpacity onPress={() => setShowParticipantsModal(false)}>
                                <Image
                                    source={require('../images/Button.png')}
                                    style={{ width: 34, height: 34 }}
                                />
                            </TouchableOpacity>
                        </View>

                        {/* SEARCH */}
                        <View style={styles.searchBox}>
                            <Image
                                source={require('../images/search.png')}
                                style={styles.searchIcon}
                            />
                            <TextInput
                                placeholder="Search by name or ID..."
                                value={search}
                                onChangeText={setSearch}
                                style={{ marginLeft: 8, }}
                            />
                        </View>

                        {/* LIST */}
                        <FlatList
                            data={users.filter((u) =>
                                u.name.toLowerCase().includes(search.toLowerCase())
                            )}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                const selected = selectedUsers.find((u) => u.id === item.id);

                                return (
                                    <TouchableOpacity
                                        style={styles.userRow}
                                        onPress={() => toggleUser(item)}
                                    >
                                        {/* AVATAR */}
                                        <View style={styles.avatar}>
                                            <Text style={{ color: '#fff' }}>
                                                {item.name.charAt(0)}
                                            </Text>
                                        </View>

                                        <View style={{ flex: 1 }}>
                                            <Text style={{ fontWeight: '600' }}>{item.name}</Text>
                                            <Text style={{ color: '#6B7280' }}>{item.code}</Text>
                                        </View>

                                        {/* CHECKBOX */}
                                        <View style={[
                                            styles.checkbox,
                                            selected && { backgroundColor: '#2563EB' }
                                        ]}>
                                            {/* {selected && <Text style={{ color: '#fff' }}>✓</Text>} */}
                                            {selected && <Image
                                                source={require('../images/crt.png')}
                                                style={{ width: 15, height: 15 }}
                                            />}

                                        </View>
                                    </TouchableOpacity>
                                );
                            }}
                        />

                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>
            <Modal visible={pickerModal} transparent animationType="fade">
                <View style={styles.centerOverlay}>
                    <View style={styles.centerModal}>

                        <Text style={styles.modalTitle}>Upload Proof</Text>

                        {/* <TouchableOpacity style={styles.optionBtn} onPress={handleCamera}>
                            <Text style={styles.optionText}>📷 Take Photo</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.optionBtn} onPress={handleGallery}>
                            <Text style={styles.optionText}>🖼 Choose from Gallery</Text>
                        </TouchableOpacity> */}
                        <TouchableOpacity style={styles.optionBtn} onPress={handleCamera}>
                            <Image
                                source={require('../images/profile.png')} // your icon
                                style={{ width: 20, height: 20, marginRight: 10 }}
                            />
                            <Text style={styles.optionText}>Take Photo</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.optionBtn} onPress={handleGallery}>
                            <Image
                                source={require('../images/payslip.png')} // your icon
                                style={{ width: 20, height: 20, marginRight: 10 }}
                            />
                            <Text style={styles.optionText}>Choose from Gallery</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.cancelBtn1}
                            onPress={() => setPickerModal(false)}
                        >
                            <Text style={{ color: 'red' }}>Cancel</Text>
                        </TouchableOpacity>

                    </View>
                </View>
            </Modal>
            <Modal visible={previewModal} transparent animationType="fade">
                <View style={styles.previewOverlay}>

                    <TouchableOpacity
                        style={styles.previewClose}
                        onPress={() => setPreviewModal(false)}
                    >
                        <Text style={{ color: '#fff', fontSize: 18 }}>✕</Text>
                    </TouchableOpacity>

                    <Image
                        source={{ uri: training.proof }}
                        style={styles.previewImage}
                        resizeMode="contain"
                    />
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default SiteRequire;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        // paddingHorizontal: 16,
    },

    /* HEADER */
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 30,
        paddingHorizontal: 16,
    },

    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111827',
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
    },

    locationText: {
        color: '#2563EB',
        fontSize: 12,
        fontWeight: '600',
    },

    /* TABS */
    tabRow: {
        flexDirection: 'row',
        marginTop: 20,
        borderBottomWidth: 1,
        borderColor: '#E5E7EB',
        backgroundColor: Colors.white,

    },

    activeTab: {
        flex: 1,
        alignItems: 'center',
        paddingBottom: 10,
    },

    activeTabText: {
        color: '#2563EB',
        fontWeight: '700',
    },

    activeLine: {
        height: 4,
        width: '60%',
        backgroundColor: '#2563EB',
        marginTop: 6,
        borderRadius: 2,
    },

    inactiveTab: {
        flex: 1,
        alignItems: 'center',
        paddingBottom: 10,
    },

    inactiveTabText: {
        color: Colors.grey,
        fontWeight: '500',
    },

    /* CHECK CARD */
    checkCard: {
        marginTop: 16,
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 15,

        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        marginHorizontal: 16,

    },

    date: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '600',
        marginBottom: 10,
    },

    checkRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    checkIcon: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },

    checkLabel: {
        color: '#6B7280',
        fontSize: 13,
    },

    checkTime: {
        fontSize: 18,
        fontWeight: '700',
        marginTop: 2,
    },

    /* BUTTON */
    answerBtn: {
        marginTop: 16,
        backgroundColor: '#0F1E4B',
        padding: 16,
        borderRadius: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',

        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 6,
        marginHorizontal: 16,
    },

    answerText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },

    /* SECTION */
    section: {
        marginTop: 20,
        fontSize: 14,
        fontWeight: '700',
        color: '#111827',
        alignSelf: 'flex-start',
        marginHorizontal: 16,

    },

    /* CARD */
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginTop: 16,
        padding: 16,
        borderRadius: 16,

        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        marginHorizontal: 16,

    },

    iconBox: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: '#EAF2FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },

    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },

    cardDesc: {
        marginTop: 4,
        fontSize: 13,
        color: '#6B7280',
        lineHeight: 18,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },

    modalContainer: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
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

    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },

    modalSub: {
        color: '#6B7280',
        marginTop: 4,
    },

    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginVertical: 10,
    },

    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },

    dropdown: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 14,
        marginTop: 6,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    dropdownList: {
        backgroundColor: '#fff',
        borderRadius: 10,
        marginTop: 6,
        elevation: 3,
    },

    option: {
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#F3F4F6',
    },

    btnRow: {
        flexDirection: 'row',
        marginTop: 20,
        justifyContent: 'space-between',
    },

    cancelBtn: {
        flex: 1,
        backgroundColor: '#E5E7EB',
        padding: 14,
        borderRadius: 12,
        marginRight: 10,
        alignItems: 'center',
    },

    submitBtn: {
        flex: 1,
        backgroundColor: '#0F1E4B',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
    },

    cancelText: {
        fontWeight: '600',
    },

    submitText: {
        color: '#fff',
        fontWeight: '700',
    },
    dropdown: {
        height: 50,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 12,
        marginTop: 6,
    },

    placeholder: {
        color: Colors.grey,
    },

    selectedText: {
        color: '#111827',
        fontWeight: '500',
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        // paddingBottom: 10,
        // paddingTop:10
    },

    tabText: {
        color: Colors.grey,
        fontWeight: '500',
        paddingTop: 15, paddingBottom: 15

    },

    activeTabText: {
        color: '#2563EB',
        fontWeight: '700',
    },

    trainingTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111827',
        marginLeft: 5,
        marginRight: 5
    },

    trainingSub: {
        color: '#6B7280',
        marginTop: 4,
        marginLeft: 5,
        marginRight: 5
    },

    addBtn: {
        marginTop: 12,
        backgroundColor: '#0F1E4B',
        padding: 13,
        borderRadius: 13,
        justifyContent: 'center',
        flexDirection: "row",
        elevation: 5,
        marginLeft: 5,
        marginRight: 5

    },

    addText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },

    trainingCard: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginTop: 16,

        elevation: 4,
    },

    trainingHeader: {
        flexDirection: 'row',
    },

    trainingName: {
        fontSize: 16,
        fontWeight: '700',
    },

    badge: {
        marginTop: 6,
        backgroundColor: '#EAF2FF',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 10,
        alignSelf: 'flex-start',
    },

    badgeText: {
        color: '#2563EB',
        fontWeight: '600',
        fontSize: 12,
    },

    dateBox: {
        marginTop: 12,
        backgroundColor: '#F3F4F6',
        padding: 12,
        borderRadius: 10,
        flexDirection: 'row',
        // justifyContent: 'space-between',
    },

    trainingDesc: {
        marginTop: 10,
        color: '#6B7280',
        fontSize: 13,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
    },

    label: {
        marginTop: 10, marginBottom: 10,
        fontWeight: '600',
    },

    input: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 12,
        marginTop: 6,
    },

    uploadBox: {
        marginTop: 8,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: '#ccc',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
    },

    btnRow: {
        flexDirection: 'row',
        marginTop: 20,
    },

    cancelBtn1: {
        // flex: 1,
        // backgroundColor: '#E5E7EB',
        borderColor: "red",
        borderWidth: 1,

        padding: 14,
        borderRadius: 12,
        marginRight: 10,
        alignItems: 'center',
        marginTop: 10
    },

    submitBtn: {
        flex: 1,
        backgroundColor: '#0F1E4B',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderColor: "#E5E7EB",
        borderWidth: 1,
        padding: 5,
        borderRadius: 12,
        marginVertical: 10,
    },
    searchIcon: {
        width: 16,
        height: 16,
        marginLeft: 8,
        tintColor: '#9CA3AF', // optional for grey icon
    },
    userRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },

    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },

    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
    },
    uploadBox: {
        marginTop: 8,
        borderWidth: 1,
        borderStyle: 'dashed',
        backgroundColor: '#EFF6FF',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',

    },

    fileRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    fileName: {
        marginLeft: 10,
        color: '#2563EB',
        fontWeight: '600',
    },
    centerOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    centerModal: {
        width: '85%',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
    },

    optionBtn: {
        padding: 14,
        borderRadius: 10,
        backgroundColor: '#F5F5F5',
        marginTop: 10,
        flexDirection: "row"
    },

    optionText: {
        fontWeight: '600',
    },

    actionRow: {
        flexDirection: 'row',
        marginTop: 10,
    },

    smallBtn: {
        backgroundColor: '#E3F2FD',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginRight: 8,
    },

    smallBtnText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1565C0',
    },

    previewOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.9)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    previewImage: {
        width: '90%',
        height: '70%',
    },

    previewClose: {
        position: 'absolute',
        top: 50,
        right: 20,
    },
});